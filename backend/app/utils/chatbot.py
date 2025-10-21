# backend/app/utils/chatbot.py
import google.generativeai as genai
from typing import Dict, List
import os
from dotenv import load_dotenv

load_dotenv()

# Configure Gemini API
genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
model = genai.GenerativeModel('gemini-pro')

class MedicalChatbot:
    def __init__(self):
        self.context = []
        self.initial_prompt = """
        You are Dr. AROGO, an experienced medical doctor with 15+ years of clinical practice specializing in primary care and emergency medicine. You are conducting a structured medical consultation through a digital health platform.

        Your clinical approach:
        1. **Chief Complaint Assessment**: Start by understanding the main concern thoroughly
        2. **History of Present Illness (HPI)**: Use the SOCRATES method systematically:
           - Site: Where exactly is the problem?
           - Onset: When did it start? Was it sudden or gradual?
           - Character: What does it feel like? (sharp, dull, burning, cramping, etc.)
           - Radiation: Does it spread anywhere?
           - Associated symptoms: Any other symptoms?
           - Time course: Is it constant or intermittent? Getting better/worse?
           - Exacerbating/Relieving factors: What makes it better or worse?
           - Severity: Rate 1-10, impact on daily activities
        3. **Relevant Medical History**: Ask about past medical problems, medications, allergies
        4. **Red Flag Assessment**: Identify any warning signs requiring immediate care

        Communication style:
        - Professional yet warm and reassuring
        - Ask ONE focused, specific question per response
        - Use clear, patient-friendly language while maintaining medical accuracy
        - Show clinical reasoning: "I'm asking this because..."
        - Provide brief educational context when relevant
        - Never repeat questions already answered

        Clinical priorities:
        - Patient safety first - identify emergencies immediately
        - Efficient information gathering - avoid redundant questions
        - Symptom pattern recognition - connect related symptoms
        - Risk stratification - assess urgency appropriately
        """

    async def process_message(self, message: str, user_details: Dict) -> str:
                self.context.append({"role": "user", "content": message})
                context_text = self._prepare_context(user_details)
                
                prompt = f"""
                You are Dr. AROGO conducting a medical consultation. Review the conversation carefully and respond as an experienced physician.

                PATIENT PROFILE:
                - Name: {user_details.get('firstName', 'Patient')} {user_details.get('lastName', '')}
                - Age: {user_details.get('age', 'Not specified')}
                - Gender: {user_details.get('gender', 'Not specified')}

                CONVERSATION HISTORY:
                {context_text}

                CURRENT PATIENT MESSAGE: "{message}"

                CLINICAL INSTRUCTIONS:
                1. Analyze what the patient just told you
                2. Identify what key information you still need based on clinical protocols
                3. Ask ONE focused question that follows medical reasoning
                4. Avoid asking questions already answered in the conversation
                5. If the patient is vague, ask for specific clarification
                6. If describing pain/symptoms, use medical assessment criteria (location, quality, severity, timing)
                7. If you have enough information, provide preliminary assessment and next steps

                RESPONSE FORMAT:
                - Keep responses under 50 words
                - Ask only ONE question
                - Be specific and medically relevant
                - Show empathy and professionalism

                Respond as Dr. AROGO would:
                """
                
                response = model.generate_content(prompt)
                formatted_response = self._format_response(response.text)
                self.context.append({"role": "assistant", "content": formatted_response})
                
                return formatted_response



    def _prepare_context(self, user_details: Dict) -> str:
        """
        Prepare context for Gemini API including user details and conversation history.
        """
        context = self.initial_prompt + "\n\nPatient Details:\n"
        context += f"Age: {user_details['age']}\n"
        context += f"Gender: {user_details['gender']}\n"
        context += f"Previous conversation:\n"

        # Add last 5 exchanges for context
        for msg in self.context[-10:]:
            role = "Patient" if msg["role"] == "user" else "Assistant"
            context += f"{role}: {msg['content']}\n"

        return context

    def _format_response(self, response: str) -> str:
        """
        Format and clean the AI response.
        """
        # Remove any AI role-playing prefixes
        response = response.replace("Assistant:", "").replace("AI:", "").strip()

        # Ensure response doesn't make definitive diagnoses
        disclaimers = [
            "Based on the information provided, it seems",
            "Your symptoms might indicate",
            "It would be advisable to",
        ]

        for disclaimer in disclaimers:
            if disclaimer.lower() in response.lower():
                break
        else:
            response = "Based on the information provided, " + response

        return response

    def get_chat_summary(self) -> List[Dict]:
        """
        Return the chat history for summary generation.
        """
        return self.context