# backend/app/config/database.py
from pymongo import MongoClient, ASCENDING
from redis import Redis
from dotenv import load_dotenv
import os
import logging

logger = logging.getLogger(__name__)

load_dotenv()

# MongoDB Configuration
MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
DATABASE_NAME = os.getenv("DATABASE_NAME", "arogo_fastapi")

# Redis Configuration
REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379")

ENVIRONMENT = os.getenv("ENVIRONMENT", "development").lower()

class _InMemoryResult:
    def __init__(self, inserted_id=None, modified=False):
        self.inserted_id = inserted_id
        self.modified_count = 1 if modified else 0

class InMemoryCollection:
    """Minimal in-memory stand‑in for a MongoDB collection (development fallback)."""
    def __init__(self):
        self._data = {}

    def find_one(self, filter_: dict):
        # Only support lookup by consultation_id or exact simple match
        if "consultation_id" in filter_:
            return self._data.get(filter_["consultation_id"]) or None
        # Naive scan for other simple equality filters
        for doc in self._data.values():
            match = True
            for k, v in filter_.items():
                if doc.get(k) != v:
                    match = False
                    break
            if match:
                return doc
        return None

    def insert_one(self, document: dict):
        cid = document.get("consultation_id") or str(len(self._data) + 1)
        document["consultation_id"] = cid
        self._data[cid] = document
        return _InMemoryResult(inserted_id=cid)

    def update_one(self, filter_: dict, update: dict):
        doc = self.find_one(filter_)
        if not doc:
            return _InMemoryResult(modified=False)
        # Handle $set and $push (subset of Mongo operators used in code)
        if "$set" in update:
            for k, v in update["$set"].items():
                doc[k] = v
        if "$push" in update:
            for k, v in update["$push"].items():
                if k not in doc or not isinstance(doc[k], list):
                    doc[k] = []
                # If value is list of messages, extend; else append
                if isinstance(v, list):
                    doc[k].extend(v)
                else:
                    doc[k].append(v)
        return _InMemoryResult(modified=True)

    # No-op methods to mirror PyMongo API surface used during startup
    def create_index(self, *args, **kwargs):
        return None


def _init_mongo():
    try:
        # Use shorter timeouts in dev to fail fast
        client = MongoClient(MONGODB_URL, serverSelectionTimeoutMS=3000, connectTimeoutMS=3000)
        # Attempt a ping (will raise if unreachable)
        client.admin.command('ping')
        db = client[DATABASE_NAME]
        coll = db.consultations
        return client, db, coll, False
    except Exception as e:
        if ENVIRONMENT == 'development':
            logger.warning(f"MongoDB unreachable, using in-memory fallback (development mode). Detail: {e}")
            mem = InMemoryCollection()
            return None, None, mem, True
        else:
            logger.error(f"MongoDB connection failed in {ENVIRONMENT} mode: {e}")
            raise


mongodb_client, database, consultations_collection, USING_IN_MEMORY_DB = _init_mongo()

def setup_indexes():
    if USING_IN_MEMORY_DB:
        return  # Nothing to index for in-memory
    try:
        consultations_collection.create_index([("consultation_id", ASCENDING)], unique=True)
        consultations_collection.create_index([("user_details.email", ASCENDING)])
        consultations_collection.create_index([("created_at", ASCENDING)])
        consultations_collection.create_index([("status", ASCENDING)])
        logger.info("Database indexes created successfully")
    except Exception as e:
        logger.error(f"Error creating indexes: {str(e)}")

setup_indexes()

class DummyRedis:
    """Lightweight in-memory Redis substitute for development when Redis is down."""
    def __init__(self):
        self._store = {}
    def setex(self, key, ttl, value):
        self._store[key] = value  # TTL ignored in simple fallback
    def get(self, key):
        return self._store.get(key)
    def ping(self):
        return True

def _init_redis():
    try:
        r = Redis.from_url(REDIS_URL, decode_responses=True)
        r.ping()
        return r, False
    except Exception as e:
        if ENVIRONMENT == 'development':
            logger.warning(f"Redis unreachable, using in-memory fallback (development mode). Detail: {e}")
            return DummyRedis(), True
        else:
            logger.error(f"Redis connection failed in {ENVIRONMENT} mode: {e}")
            raise

redis_client, USING_IN_MEMORY_REDIS = _init_redis()

__all__ = [
    "mongodb_client",
    "database",
    "consultations_collection",
    "redis_client",
    "USING_IN_MEMORY_DB",
    "USING_IN_MEMORY_REDIS"
]