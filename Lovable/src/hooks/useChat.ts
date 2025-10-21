import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

interface ChatMessage {
  id: string;
  message_text: string | null;
  sender_type: string;
  created_at: string;
  audio_url?: string | null;
  message_type?: string;
}

interface EmergencyAlert {
  type: 'critical' | 'urgent';
  message: string;
  symptoms: string[];
}

export const useChat = (consultationId: string, language: string) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestDiagnosis, setSuggestDiagnosis] = useState(false);
  const [conversationLength, setConversationLength] = useState(0);
  const [emergencyAlert, setEmergencyAlert] = useState<EmergencyAlert | null>(null);
  const { toast } = useToast();

  // Load existing messages
  useEffect(() => {
    const loadMessages = async () => {
      const { data, error } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('consultation_id', consultationId)
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error loading messages:', error);
        return;
      }

      setMessages(data || []);
      const userMessages = (data || []).filter(msg => msg.sender_type === 'user');
      setConversationLength(userMessages.length);
    };

    if (consultationId) {
      loadMessages();
    }
  }, [consultationId]);

  // Real-time message updates
  useEffect(() => {
    if (!consultationId) return;

    const channel = supabase
      .channel('chat_messages')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'chat_messages',
          filter: `consultation_id=eq.${consultationId}`
        },
        (payload) => {
          const newMessage = payload.new as ChatMessage;
          setMessages(prev => [...prev, newMessage]);
          
          if (newMessage.sender_type === 'user') {
            setConversationLength(prev => prev + 1);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [consultationId]);

  const sendMessage = useCallback(async (
    message: string, 
    senderType: 'user' | 'ai' = 'user',
    isVoice: boolean = false
  ) => {
    try {
      if (senderType === 'user') {
        setIsLoading(true);
        
        // Call the chat-bot edge function
        const { data, error } = await supabase.functions.invoke('chat-bot', {
          body: {
            consultationId,
            message,
            messageType: isVoice ? 'audio' : 'text',
            language
          }
        });

        if (error) throw error;

        // Check if AI suggests diagnosis
        if (data.suggest_diagnosis) {
          setSuggestDiagnosis(true);
        }

        // Check for red flags and emergency symptoms
        const emergencyKeywords = [
          'chest pain', 'heart attack', 'difficulty breathing', 'severe headache',
          'stroke symptoms', 'blood', 'unconscious', 'seizure', 'allergic reaction'
        ];

        const hasEmergencySymptoms = emergencyKeywords.some(keyword => 
          message.toLowerCase().includes(keyword)
        );

        if (hasEmergencySymptoms) {
          setEmergencyAlert({
            type: 'critical',
            message: 'Based on your symptoms, you may need immediate medical attention. Please consider calling emergency services or visiting the nearest hospital.',
            symptoms: emergencyKeywords.filter(keyword => message.toLowerCase().includes(keyword))
          });

          // Store red flag in database
          await supabase.from('red_flags').insert({
            consultation_id: consultationId,
            flag_type: 'emergency_symptoms',
            detected_symptoms: emergencyKeywords.filter(keyword => message.toLowerCase().includes(keyword))
          });
        }

      } else {
        // AI message - store directly (for initial greeting)
        const { error } = await supabase
          .from('chat_messages')
          .insert({
            consultation_id: consultationId,
            sender_type: 'ai',
            message_text: message,
            message_type: 'text'
          });

        if (error) throw error;
      }

    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  }, [consultationId, language, toast]);

  const dismissEmergencyAlert = useCallback(() => {
    setEmergencyAlert(null);
  }, []);

  return {
    messages,
    isLoading,
    sendMessage,
    suggestDiagnosis,
    conversationLength,
    emergencyAlert,
    dismissEmergencyAlert
  };
};