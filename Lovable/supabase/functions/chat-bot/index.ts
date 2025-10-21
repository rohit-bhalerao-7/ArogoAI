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

interface ChatRequest {
  consultationId: string;
  message: string;
  messageType?: 'text' | 'audio';
  audioUrl?: string;
  language?: string;
}

const medicalQuestions = [
  "Can you describe your main symptoms?",
  "When did these symptoms start?",
  "How severe would you rate your symptoms on a scale of 1-10?",
  "Have you experienced these symptoms before?",
  "Are you currently taking any medications?",
  "Do you have any known allergies?",
  "Any recent changes in your daily routine or diet?",
  "Have you traveled recently?",
  "Any family history of similar conditions?",
  "Are there any other symptoms you'd like to mention?"
];

const getContextualResponse = async (conversationHistory: any[], currentMessage: string, language: string = 'en') => {
  const conversationText = conversationHistory
    .slice(-10) // Get last 10 messages for context
    .map(msg => `${msg.sender_type}: ${msg.message_text}`)
    .join('\n');

  const systemPrompt = `You are ArogoAI, a compassionate AI health assistant designed for Indian patients. Your role is to:

1. Ask relevant medical questions to understand symptoms
2. Provide empathetic responses and reassurance
3. Guide patients through systematic symptom collection
4. Use simple, clear language (respond in ${language} if not English)
5. Be culturally sensitive to Indian healthcare practices
6. NEVER provide definitive diagnoses - only collect information

Guidelines:
- Ask one question at a time
- Be warm and understanding
- Use familiar terms for Indian context
- If patient seems anxious, provide reassurance
- After gathering sufficient information (5-7 exchanges), suggest moving to diagnosis

Current conversation:
${conversationText}

Latest message: ${currentMessage}

Respond naturally and ask the next most relevant question. Keep responses under 100 words.`;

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
        { role: 'user', content: currentMessage }
      ],
      temperature: 0.7,
      max_tokens: 200,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.status}`);
  }

  const aiResponse = await response.json();
  return aiResponse.choices[0].message.content;
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { consultationId, message, messageType = 'text', audioUrl, language = 'en' }: ChatRequest = await req.json();

    if (!consultationId || !message) {
      throw new Error('Missing required fields: consultationId and message');
    }

    // Store user message
    await supabase.from('chat_messages').insert({
      consultation_id: consultationId,
      sender_type: 'user',
      message_text: message,
      audio_url: audioUrl,
      message_type: messageType
    });

    // Get conversation history
    const { data: conversationHistory } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('consultation_id', consultationId)
      .order('created_at', { ascending: true });

    // Get AI response
    const aiResponse = await getContextualResponse(conversationHistory || [], message, language);

    // Store AI response
    await supabase.from('chat_messages').insert({
      consultation_id: consultationId,
      sender_type: 'ai',
      message_text: aiResponse,
      message_type: 'text'
    });

    // Check if we have enough information for diagnosis (basic heuristic)
    const userMessages = (conversationHistory || []).filter(msg => msg.sender_type === 'user');
    const shouldOfferDiagnosis = userMessages.length >= 5;

    return new Response(JSON.stringify({
      message: aiResponse,
      suggest_diagnosis: shouldOfferDiagnosis,
      conversation_length: userMessages.length
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in chat-bot function:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      message: "I'm sorry, I'm having trouble processing your message. Please try again."
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});