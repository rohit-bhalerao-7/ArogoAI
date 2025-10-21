import { useEffect, useRef } from "react";
import { AlertTriangle } from "lucide-react";
import MessageBubble from "@/components/MessageBubble";
import VoiceInput from "@/components/VoiceInput";
import { useChat } from "@/hooks/useChat";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface ChatInterfaceProps {
  consultationId: string;
  language: string;
  onDiagnosisReady: (consultationId: string) => void;
}

const ChatInterface = ({ consultationId, language, onDiagnosisReady }: ChatInterfaceProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const {
    messages,
    isLoading,
    sendMessage,
    suggestDiagnosis,
    conversationLength,
    emergencyAlert,
    dismissEmergencyAlert
  } = useChat(consultationId, language);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Send initial greeting message
  useEffect(() => {
    if (messages.length === 0) {
      const greetingMessages = {
        'en': "Hello! I'm ArogoAI, your healthcare assistant. I'm here to help understand your symptoms. Could you please describe how you're feeling today?",
        'hi': "नमस्ते! मैं ArogoAI हूं, आपका स्वास्थ्य सहायक। मैं आपके लक्षणों को समझने में मदद करूंगा। कृपया बताएं कि आज आप कैसा महसूस कर रहे हैं?",
        'ta': "வணக்கம்! நான் ArogoAI, உங்கள் சுகாதார உதவியாளர். உங்கள் அறிகுறிகளை புரிந்துகொள்ள உதவ இங்கே இருக்கிறேன். இன்று நீங்கள் எப்படி உணர்கிறீர்கள் என்று சொல்ல முடியுமா?",
        'te': "హలో! నేను ArogoAI, మీ ఆరోగ్య సహాయకురాలిని। మీ లక్షణాలను అర్థం చేసుకోవడంలో సహాయం చేయడానికి ఇక్కడ ఉన్నాను. దయచేసి ఈ రోజు మీరు ఎలా అనిపిస్తున్నారో చెప్పగలరా?",
        'bn': "হ্যালো! আমি ArogoAI, আপনার স্বাস্থ্যসেবা সহায়ক। আপনার লক্ষণগুলি বুঝতে সাহায্য করার জন্য আমি এখানে আছি। অনুগ্রহ করে বলুন আজ আপনি কেমন অনুভব করছেন?"
      };

      const greeting = greetingMessages[language as keyof typeof greetingMessages] || greetingMessages.en;
      
      // Add AI greeting message to database
      sendMessage(greeting, 'ai');
    }
  }, [messages.length, language, sendMessage]);

  return (
    <div className="flex flex-col h-full">
      {/* Emergency Alert */}
      {emergencyAlert && (
        <Alert className="mx-4 mt-4 border-destructive bg-destructive/10">
          <AlertTriangle className="h-4 w-4 text-destructive" />
          <AlertDescription className="text-destructive font-medium">
            {emergencyAlert.message}
            <div className="flex gap-2 mt-3">
              <Button size="sm" variant="destructive" onClick={() => window.open('tel:108')}>
                Call 108 (Emergency)
              </Button>
              <Button size="sm" variant="outline" onClick={dismissEmergencyAlert}>
                I understand
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message.message_text || ''}
            isUser={message.sender_type === 'user'}
            timestamp={message.created_at}
            audioUrl={message.audio_url}
          />
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-muted rounded-2xl px-4 py-3 max-w-xs">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Diagnosis Ready Button */}
      {suggestDiagnosis && conversationLength >= 5 && (
        <div className="px-4 py-3 border-t bg-healthcare-light">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-sm text-muted-foreground mb-3">
              I have gathered enough information about your symptoms.
            </p>
            <Button 
              onClick={() => onDiagnosisReady(consultationId)}
              className="bg-gradient-healthcare text-white hover:opacity-90"
            >
              Get AI Diagnosis Report
            </Button>
          </div>
        </div>
      )}

      {/* Voice Input */}
      <VoiceInput
        onSendMessage={(message, isVoice) => sendMessage(message, 'user', isVoice)}
        disabled={isLoading}
        language={language}
      />
    </div>
  );
};

export default ChatInterface;