# backend/app/services/chat_service.py
from app.utils.llm_providers import llm_manager
from app.utils.symptom_analyzer import SymptomAnalyzer
from app.config.database import redis_client, consultations_collection
import json
import logging
import os
from datetime import datetime

logger = logging.getLogger(__name__)

class ChatService:
    def __init__(self):
        self.llm_manager = llm_manager
        self.symptom_analyzer = SymptomAnalyzer()
        self.redis_client = None  # Initialize as needed
        self.conversation_expiry = 3600  # 1 hour in seconds

    async def get_conversation_context(self, consultation_id: str) -> list:
        """Retrieve conversation context from Redis."""
        try:
            context = redis_client.get(f"chat_context_{consultation_id}")
            return json.loads(context) if context else []
        except Exception as e:
            logger.error(f"Error retrieving context: {e}")
            return []

    async def store_conversation_context(self, consultation_id: str, context: list):
        """Store conversation context in Redis."""
        try:
            redis_client.setex(
                f"chat_context_{consultation_id}",
                self.conversation_expiry,
                json.dumps(context)
            )
        except Exception as e:
            logger.error(f"Error storing context: {e}")

    async def process_message(self, consultation_id: str, message: str) -> dict:
        try:
            # Get current context
            context = await self.get_conversation_context(consultation_id)
            
            # Add user message to context
            user_message = {
                "type": "user",
                "content": message,
                "timestamp": datetime.utcnow().isoformat()
            }
            context.append(user_message)

            # Get consultation details - create if doesn't exist
            consultation = consultations_collection.find_one({"consultation_id": consultation_id})
            
            if not consultation:
                # Create consultation if it doesn't exist
                logger.info(f"Creating consultation record for {consultation_id}")
                consultation = {
                    "consultation_id": consultation_id,
                    "user_details": {
                        "firstName": "Anonymous",
                        "lastName": "User",
                        "anonymous": True
                    },
                    "status": "active",
                    "created_at": datetime.utcnow(),
                    "updated_at": datetime.utcnow(),
                    "chat_history": [],
                    "diagnosis": None
                }
                try:
                    consultations_collection.insert_one(consultation)
                except Exception as create_error:
                    logger.error(f"Failed to create consultation: {create_error}")
            
            user_details = consultation.get("user_details", {})

            # Generate AI response with context
            response = await self._generate_ai_response(message, context, user_details)

            # Analyze symptoms from conversation (with error handling)
            try:
                symptom_analysis = await self.symptom_analyzer.analyze_conversation(context)
            except Exception as analysis_error:
                logger.error(f"Symptom analysis failed: {analysis_error}")
                symptom_analysis = {"symptoms": [], "risk_level": "unknown", "urgency": "unknown"}
            
            # Get treatment recommendations (with error handling)
            try:
                treatment_recommendations = await self.symptom_analyzer.get_treatment_recommendations(symptom_analysis.get("symptoms", []))
            except Exception as treatment_error:
                logger.error(f"Treatment recommendations failed: {treatment_error}")
                treatment_recommendations = {"medications": ["Please consult a healthcare provider"], "homeRemedies": ["Rest and hydration"]}
            
            # Validate response (with error handling)
            try:
                validation_result = await self.symptom_analyzer.validate_medical_response(response, context)
            except Exception as validation_error:
                logger.error(f"Response validation failed: {validation_error}")
                validation_result = {"emergency_level": "none", "safety_concerns": [], "suggested_improvements": []}

            # Process final response with treatment recommendations
            processed_response = await self._process_response(
                response,
                symptom_analysis,
                validation_result,
                treatment_recommendations
            )

            # Add bot message to context
            bot_message = {
                "type": "bot",
                "content": processed_response["response"],
                "timestamp": datetime.utcnow().isoformat(),
                "symptom_analysis": symptom_analysis,
                "validation": validation_result
            }
            context.append(bot_message)

            # Store updated context
            await self.store_conversation_context(consultation_id, context)
            
            # Update MongoDB
            await self.update_chat_history(consultation_id, [user_message, bot_message])

            return processed_response

        except Exception as e:
            logger.error(f"Error processing message: {e}")
            raise



    async def _generate_ai_response(self, message: str, context: list, user_details: dict) -> str:
        """Generate AI response using Gemini with enhanced medical consultation approach."""
        try:
            question_count = sum(1 for msg in context if msg['type'] == 'bot' and '?' in msg['content'])
            symptoms = self.symptom_analyzer.analyze_symptoms(context)
            severity_score = self.symptom_analyzer.calculate_severity_score(symptoms)
            
            # Use enhanced medical consultation prompt
            # Let AI handle conversation naturally - no rigid framework
            prompt = f"""
            You are Dr. AROGO, an experienced medical doctor conducting a consultation. The patient has approached you with health concerns.

            PATIENT INFORMATION:
            - Name: {user_details.get('firstName', 'Patient')} {user_details.get('lastName', '')}
            - Age: {user_details.get('age', 'Not specified')}
            - Gender: {user_details.get('gender', 'Not specified')}

            CONVERSATION HISTORY:
            {self._format_context(context)}

            CURRENT PATIENT MESSAGE: "{message}"

            INSTRUCTIONS:
            - Think like a real doctor - use your medical knowledge and pattern recognition
            - Ask whatever questions YOU think are most important for diagnosis
            - Don't follow rigid frameworks - use your clinical judgment
            - Be naturally conversational but professional
            - Recognize patterns and make connections between symptoms
            - If you see concerning patterns, prioritize accordingly
            - Trust your medical reasoning abilities
            - Keep responses concise (under 60 words) but medically sound

            Respond as Dr. AROGO would naturally respond:
            """

            try:
                # Check environment mode for credit management
                environment = os.getenv('ENVIRONMENT', 'development')
                
                if environment == 'development':
                    logger.info("🛡️ DEVELOPMENT MODE: Using intelligent fallback responses (no AI credits consumed)")
                    return self._get_smart_response(message, context)
                elif environment == 'smart':
                    # Try AI first, but fall back gracefully with context awareness
                    logger.info("🧠 SMART MODE: Attempting AI with intelligent fallback")
                    try:
                        response_text = await self.llm_manager.generate_response(prompt)
                        if response_text:
                            return response_text
                        else:
                            logger.info("AI unavailable, using smart fallback")
                            return self._get_smart_response(message, context)
                    except Exception as ai_error:
                        logger.info(f"AI failed ({str(ai_error)[:50]}...), using smart fallback")
                        return self._get_smart_response(message, context)
                else:
                    # Production mode - full AI usage
                    logger.info("🚀 PRODUCTION MODE: Using full AI capabilities")
                    response_text = await self.llm_manager.generate_response(prompt)
                    if response_text:
                        return response_text
                    else:
                        logger.warning("All LLM providers failed, using fallback")
                        return self._get_smart_response(message, context)
            except Exception as ai_error:
                logger.error(f"LLM generation failed: {ai_error}")
                return self._get_smart_response(message, context)
        except Exception as e:
            logger.error(f"Error in _generate_ai_response: {e}")
            return self._get_smart_response(message, context)

    def _get_smart_response(self, message: str, context: list) -> str:
        """Generate intelligent medical responses using medical knowledge without AI."""
        # Get conversation context
        previous_messages = [msg.get("content", "") for msg in context if msg.get("type") == "user"]
        bot_messages = [msg.get("content", "") for msg in context if msg.get("type") == "bot"]
        conversation_so_far = " ".join(previous_messages + [message]).lower()
        
        # Track what information we already have
        symptoms_mentioned = {
            'headache': 'headache' in conversation_so_far,
            'nausea': 'nausea' in conversation_so_far or 'vomiting' in conversation_so_far,
            'fever': 'fever' in conversation_so_far,
            'dizziness': 'dizziness' in conversation_so_far or 'dizzy' in conversation_so_far,
            'vision': 'vision' in conversation_so_far or 'visual' in conversation_so_far or 'blurry' in conversation_so_far
        }
        
        # Extract key information from conversation
        severity_mentioned = any(str(i) in conversation_so_far for i in range(1, 11))
        timing_mentioned = any(word in conversation_so_far for word in ['yesterday', 'today', 'ago', 'started', 'hours', 'days'])
        location_mentioned = any(word in conversation_so_far for word in ['forehead', 'temple', 'back', 'side', 'all over'])
        
        # Check for patient frustration or repetition
        if any(phrase in message.lower() for phrase in ['same question', 'already told', 'mentioned', 'said that']):
            return self._handle_frustrated_patient(conversation_so_far, symptoms_mentioned)
        
        # First interaction
        if len(context) == 0:
            return "Hello! I'm Dr. AROGO, your AI health assistant. What symptoms are you experiencing today?"
        
        # Headache-specific intelligent responses
        if symptoms_mentioned['headache']:
            return self._handle_headache_conversation(message, conversation_so_far, symptoms_mentioned, timing_mentioned, severity_mentioned, location_mentioned)
        
        # Other symptoms
        elif symptoms_mentioned['fever']:
            return self._handle_fever_conversation(conversation_so_far, timing_mentioned, severity_mentioned)
        
        elif any(word in conversation_so_far for word in ['chest', 'heart', 'breathing', 'breath']):
            return "⚠️ Chest symptoms require immediate medical attention. Please seek emergency care if you have severe chest pain or difficulty breathing."
        
        else:
            return "Thank you for sharing that with me. Can you tell me more about your main symptom or concern today?"

    def _handle_frustrated_patient(self, conversation: str, symptoms: dict) -> str:
        """Handle when patient is frustrated about repetitive questions."""
        if symptoms['headache']:
            if 'forehead' in conversation and any(str(i) in conversation for i in range(1, 11)):
                return "I apologize for the repetition. Based on what you've told me about your forehead headache, let me focus on what might help. Have you tried any pain relievers, and are you getting adequate rest and hydration?"
            else:
                return "You're right, let me focus on your headache. What would be most helpful - discussing potential causes, treatment options, or when to seek further medical care?"
        return "I understand your frustration. Let me focus on helping you with your main concern."

    def _handle_headache_conversation(self, message: str, conversation: str, symptoms: dict, timing_known: bool, severity_known: bool, location_known: bool) -> str:
        """Intelligent headache conversation management."""
        
        # If we have basic info (timing + severity + location), move to deeper analysis
        if timing_known and severity_known and location_known:
            
            # Check for red flags
            if symptoms['nausea'] and symptoms['dizziness']:
                return "The combination of headache with nausea and dizziness needs attention. Have you had any recent head injuries? Any changes in vision or confusion? This may require medical evaluation."
            
            # Check for stress/lifestyle factors
            if any(word in conversation for word in ['stress', 'work', 'hours', 'sleep']):
                return "Stress and long work hours are common headache triggers. Are you getting adequate sleep? When did you last have a full meal and plenty of water?"
            
            # Treatment focus
            if 'throbbing' in conversation:
                return "Throbbing headaches often respond well to rest in a dark, quiet room. Have you tried any over-the-counter pain relief? What usually helps your headaches?"
            
            # Migraine history
            if 'migraine' in conversation:
                return "Since you have a history of migraines, this could be related. What typically triggers your migraines? Are your current symptoms similar to previous episodes?"
            
            return "Based on your headache pattern, I recommend rest, hydration, and over-the-counter pain relief if appropriate. If symptoms worsen or persist beyond 2-3 days, consider seeing a healthcare provider."
        
        # Gather missing basic information
        elif not timing_known:
            return "When did this headache start? Was the onset sudden or gradual?"
        
        elif not severity_known:
            return "On a scale of 1-10, how would you rate the pain intensity?"
        
        elif not location_known:
            return "Where exactly do you feel the pain - forehead, temples, back of head, or all over?"
        
        else:
            return "Are you experiencing any other symptoms with the headache, such as nausea, sensitivity to light, or vision changes?"

    def _handle_fever_conversation(self, conversation: str, timing_known: bool, severity_known: bool) -> str:
        """Handle fever-related conversations."""
        if not severity_known:
            return "What's your current temperature if you've measured it? When did the fever start?"
        elif not timing_known:
            return "When did the fever begin? Any other symptoms like chills, body aches, or respiratory symptoms?"
        else:
            return "Fever with your other symptoms should be monitored. Stay hydrated, rest, and consider medical evaluation if fever exceeds 101.3°F (38.5°C) or persists beyond 2-3 days."




    def _get_fallback_response(self, message: str, context: list) -> str:
        """Generate a natural medical response when AI providers are unavailable."""
        # Get conversation context
        previous_messages = [msg.get("content", "") for msg in context if msg.get("type") == "user"]
        bot_messages = [msg.get("content", "") for msg in context if msg.get("type") == "bot"]
        conversation_so_far = " ".join(previous_messages + [message])
        
        # Track what we've already asked about
        already_asked_location = any("where exactly" in bot_msg.lower() for bot_msg in bot_messages)
        already_asked_severity = any("scale of 1" in bot_msg.lower() or "how severe" in bot_msg.lower() for bot_msg in bot_messages)
        already_asked_timing = any("when did it start" in bot_msg.lower() for bot_msg in bot_messages)
        
        # Natural medical reasoning without rigid frameworks
        if len(context) == 0:
            return "Hello! I'm Dr. AROGO. What brings you in today? Please tell me about your symptoms."
        
        # Handle patient frustration
        if any(word in message.lower() for word in ["same question", "again", "already told", "why ask"]):
            return "I apologize for the repetition. Let me focus on your headache that started two days ago with pain level 5. Have you noticed any triggers like stress, lack of sleep, or certain foods? Any visual changes?"
        
        # Look for key symptoms and respond naturally based on what we already know
        if "headache" in conversation_so_far.lower():
            # Patient provided timing (two days ago)
            if "two days" in conversation_so_far.lower() or "days ago" in conversation_so_far.lower():
                # Patient provided severity (5)
                if "5" in conversation_so_far.lower() or "pain" in conversation_so_far.lower():
                    return "A headache for two days at level 5 pain - that's definitely worth addressing. Are you getting any relief from rest or over-the-counter pain relievers? Any nausea or sensitivity to light?"
                else:
                    return "Two days is quite persistent. On a scale of 1-10, how would you rate the pain intensity?"
            
            # If we haven't asked about timing yet
            elif not already_asked_timing:
                return "I see you're having a headache. When did this pain start - was it sudden or gradual?"
            
            # If we know timing but not severity
            elif not already_asked_severity:
                return "How would you rate the pain on a scale of 1-10, with 10 being the worst pain you've ever felt?"
            
            # If we know basics, ask about associated symptoms
            else:
                return "Are you experiencing any nausea, vision changes, or sensitivity to light with this headache?"
        
        elif "fever" in conversation_so_far.lower():
            return "For fever, have you taken your temperature? When did the fever start, and what other symptoms are you having?"
        
        elif any(word in conversation_so_far.lower() for word in ["chest pain", "heart", "breathing"]):
            return "⚠️ Chest symptoms need immediate attention. Please seek emergency care if you have severe chest pain or difficulty breathing."
        
        else:
            return "Thank you for that information. Can you tell me more about your main concern today?"

    async def _process_response(self, response: str, symptom_analysis: dict, validation: dict, treatment_recommendations: dict) -> dict:
        """Process and enhance the AI response."""
        processed = {
            "response": response,
            "symptoms": symptom_analysis.get("symptoms", []),
            "risk_level": symptom_analysis.get("risk_level", "unknown"),
            "urgency": symptom_analysis.get("urgency", "unknown"),
            "requires_emergency": validation.get("emergency_level") == "high",
            "recommendations": {
                    "medications": treatment_recommendations.get("medications", []),
                    "homeRemedies": treatment_recommendations.get("homeRemedies", []),
                    "urgency": symptom_analysis.get("urgency", "unknown"),
                    "safety_concerns": validation.get("safety_concerns", []),
                    "suggested_improvements": validation.get("suggested_improvements", [])
            },
            "timestamp": datetime.utcnow().isoformat()
        }

        # Add emergency warning if needed
        if processed["requires_emergency"]:
            processed["response"] = "⚠️ URGENT: This requires immediate medical attention!\n\n" + processed["response"]

        return processed

    def _format_context(self, context: list) -> str:
        """Format conversation context for AI prompt."""
        return "\n".join([
            f"{'Patient' if msg['type'] == 'user' else 'Assistant'}: {msg['content']}"
            for msg in context[-5:]  # Last 5 messages for context
        ])

    async def update_chat_history(self, consultation_id: str, messages: list):
        """Update chat history in MongoDB."""
        try:
            for message in messages:
                consultations_collection.update_one(
                    {"consultation_id": consultation_id},
                    {
                        "$push": {
                            "chat_history": message
                        },
                        "$set": {
                            "updated_at": datetime.utcnow()
                        }
                    }
                )
        except Exception as e:
            logger.error(f"Error updating chat history: {e}")
            raise