import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
);

interface DiagnosisRequest {
  consultationId: string;
  messages: Array<{
    sender_type: 'user' | 'ai';
    message_text: string;
    created_at: string;
  }>;
  userProfile?: {
    age?: number;
    gender?: string;
    medical_conditions?: string[];
  };
}

const emergencyKeywords = [
  'chest pain', 'heart attack', 'stroke', 'can\'t breathe', 'bleeding heavily', 
  'unconscious', 'suicide', 'overdose', 'severe headache', 'blurred vision',
  'difficulty breathing', 'shortness of breath', 'chest tightness'
];

const checkRedFlags = (messages: any[]): { hasRedFlag: boolean; flags: string[] } => {
  const userMessages = messages
    .filter(msg => msg.sender_type === 'user')
    .map(msg => msg.message_text.toLowerCase());
  
  const detectedFlags: string[] = [];
  
  for (const message of userMessages) {
    for (const keyword of emergencyKeywords) {
      if (message.includes(keyword)) {
        detectedFlags.push(keyword);
      }
    }
  }
  
  return {
    hasRedFlag: detectedFlags.length > 0,
    flags: detectedFlags
  };
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { consultationId, messages, userProfile }: DiagnosisRequest = await req.json();

    if (!consultationId || !messages || messages.length === 0) {
      throw new Error('Missing required fields: consultationId and messages');
    }

    // Check for red flags first
    const redFlagCheck = checkRedFlags(messages);
    
    if (redFlagCheck.hasRedFlag) {
      // Log red flag
      await supabase.from('red_flags').insert({
        consultation_id: consultationId,
        flag_type: 'emergency',
        detected_symptoms: redFlagCheck.flags,
        emergency_actions_taken: ['immediate_medical_attention_advised']
      });

      // Update consultation status
      await supabase
        .from('consultations')
        .update({ status: 'emergency' })
        .eq('id', consultationId);

      return new Response(JSON.stringify({
        urgency_level: 'emergency',
        diagnosis: 'EMERGENCY: Immediate medical attention required',
        recommendations: [
          'Call emergency services (108/102) immediately',
          'Go to the nearest hospital emergency room',
          'Do not delay seeking immediate medical care'
        ],
        red_flags: redFlagCheck.flags,
        confidence_score: 1.0
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Extract symptoms from conversation
    const conversationText = messages
      .map(msg => `${msg.sender_type}: ${msg.message_text}`)
      .join('\n');

    const systemPrompt = `You are an AI medical assistant for initial symptom assessment in India. 

Your role is to:
1. Analyze symptoms described by the patient
2. Provide preliminary assessment (NOT a diagnosis)
3. Suggest appropriate medical specialization
4. Recommend urgency level
5. Give general health advice

IMPORTANT DISCLAIMERS:
- You are NOT replacing a doctor's consultation
- This is preliminary assessment only
- Always recommend seeing a qualified doctor
- Be culturally sensitive to Indian healthcare context

Patient Profile: ${userProfile ? JSON.stringify(userProfile) : 'Not provided'}

Conversation:
${conversationText}

Provide response in this JSON format:
{
  "symptoms": ["list of identified symptoms"],
  "preliminary_assessment": "brief assessment",
  "urgency_level": "low|medium|high",
  "recommended_specialization": "General Medicine|Cardiology|etc",
  "recommendations": ["actionable advice"],
  "confidence_score": 0.0-1.0,
  "requires_immediate_attention": false
}`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${Deno.env.get('OPENAI_API_KEY')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: 'Please analyze the conversation and provide your assessment.' }
        ],
        temperature: 0.3,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const aiResponse = await response.json();
    const aiContent = aiResponse.choices[0].message.content;
    
    let diagnosis;
    try {
      diagnosis = JSON.parse(aiContent);
    } catch (e) {
      // Fallback if JSON parsing fails
      diagnosis = {
        symptoms: ['Unable to parse symptoms'],
        preliminary_assessment: aiContent,
        urgency_level: 'medium',
        recommended_specialization: 'General Medicine',
        recommendations: ['Please consult with a qualified doctor'],
        confidence_score: 0.5,
        requires_immediate_attention: false
      };
    }

    // Store diagnosis in database
    const { data: diagnosisRecord, error: diagnosisError } = await supabase
      .from('diagnoses')
      .insert({
        consultation_id: consultationId,
        symptoms: diagnosis.symptoms,
        ai_diagnosis: diagnosis.preliminary_assessment,
        urgency_level: diagnosis.urgency_level,
        recommendations: diagnosis.recommendations,
        confidence_score: diagnosis.confidence_score
      })
      .select()
      .single();

    if (diagnosisError) {
      console.error('Error storing diagnosis:', diagnosisError);
    }

    // Update consultation status
    await supabase
      .from('consultations')
      .update({ 
        status: 'completed',
        completed_at: new Date().toISOString(),
        session_summary: diagnosis.preliminary_assessment 
      })
      .eq('id', consultationId);

    return new Response(JSON.stringify({
      diagnosis_id: diagnosisRecord?.id,
      ...diagnosis
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in ai-diagnosis function:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      urgency_level: 'medium',
      diagnosis: 'Unable to process diagnosis. Please consult with a qualified doctor.',
      recommendations: ['Please seek medical consultation from a qualified healthcare provider']
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});