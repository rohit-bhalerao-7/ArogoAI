# backend/app/models/consultation.py
from pydantic import BaseModel, EmailStr, Field, validator
from typing import Optional
import re

class ConsultationCreate(BaseModel):
    firstName: str = Field(..., min_length=1, max_length=50)
    lastName: str = Field(..., min_length=1, max_length=50)
    age: int = Field(..., gt=0, le=120)
    gender: str = Field(..., pattern="^(male|female|other)$")
    height: float = Field(..., gt=30, le=300)  # Height in cm, realistic range
    weight: float = Field(..., gt=1, le=700)   # Weight in kg, realistic range
    email: EmailStr
    mobile: str = Field(..., min_length=10, max_length=15)

    @validator('firstName', 'lastName')
    def validate_names(cls, v):
        if not re.match(r'^[a-zA-Z\s\-\'\.]+$', v):
            raise ValueError('Name can only contain letters, spaces, hyphens, apostrophes, and periods')
        return v.strip().title()

    @validator('mobile')
    def validate_mobile(cls, v):
        # Remove any non-digit characters for validation
        digits_only = re.sub(r'\D', '', v)
        if not re.match(r'^\d{10,15}$', digits_only):
            raise ValueError('Mobile number must contain 10-15 digits')
        return digits_only

    @validator('height')
    def validate_height(cls, v):
        if v < 30 or v > 300:
            raise ValueError('Height must be between 30 and 300 cm')
        return round(v, 1)

    @validator('weight')
    def validate_weight(cls, v):
        if v < 1 or v > 700:
            raise ValueError('Weight must be between 1 and 700 kg')
        return round(v, 1)

    model_config = {
        "json_schema_extra": {
            "example": {
                "firstName": "John",
                "lastName": "Doe",
                "age": 30,
                "gender": "male",
                "height": 175.0,
                "weight": 70.0,
                "email": "john.doe@example.com",
                "mobile": "1234567890"
            }
        }
    }

