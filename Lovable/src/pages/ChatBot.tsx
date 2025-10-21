import { useEffect, useState } from "react";
import { ArrowLeft, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import ChatInterface from "@/components/ChatInterface";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
];

const ChatBot = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [consultationId, setConsultationId] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [isCreatingSession, setIsCreatingSession] = useState(true);

  // Create consultation session on page load
  useEffect(() => {
    const createConsultation = async () => {
      try {        
        const { data, error } = await supabase
          .from('consultations')
          .insert({
            language_used: selectedLanguage,
            status: 'active'
          })
          .select()
          .single();

        if (error) throw error;

        setConsultationId(data.id);
      } catch (error) {
        console.error('Error creating consultation:', error);
        toast({
          title: "Error",
          description: "Failed to start consultation. Please try again.",
          variant: "destructive",
        });
        navigate('/');
      } finally {
        setIsCreatingSession(false);
      }
    };

    createConsultation();
  }, [selectedLanguage, navigate, toast]);

  const currentLanguage = languages.find(lang => lang.code === selectedLanguage) || languages[0];

  if (isCreatingSession) {
    return (
      <div className="min-h-screen bg-gradient-healthcare flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-lg">Starting your consultation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-gradient-healthcare text-white px-4 py-3 shadow-healthcare">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/')}
              className="text-white hover:bg-white/10 p-2"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="font-semibold text-lg">ArogoAI Assistant</h1>
              <p className="text-xs opacity-90">Powered by Advanced AI</p>
            </div>
          </div>
          
          {/* Language Selector */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowLanguageMenu(!showLanguageMenu)}
              className="text-white hover:bg-white/10 flex items-center gap-2"
            >
              <Globe className="h-4 w-4" />
              <span className="text-lg">{currentLanguage.flag}</span>
              <span className="hidden sm:inline">{currentLanguage.name}</span>
            </Button>
            
            {showLanguageMenu && (
              <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border min-w-[200px] z-50">
                {languages.map((language) => (
                  <button
                    key={language.code}
                    onClick={() => {
                      setSelectedLanguage(language.code);
                      setShowLanguageMenu(false);
                    }}
                    className={`w-full text-left px-4 py-3 hover:bg-muted flex items-center gap-3 text-foreground ${
                      selectedLanguage === language.code ? 'bg-primary/10' : ''
                    }`}
                  >
                    <span className="text-lg">{language.flag}</span>
                    <span className="font-medium">{language.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="flex-1 max-w-4xl mx-auto w-full">
        {consultationId && (
          <ChatInterface 
            consultationId={consultationId}
            language={selectedLanguage}
            onDiagnosisReady={(consultationId) => {
              navigate(`/report/${consultationId}`);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default ChatBot;