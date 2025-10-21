import { useState, useRef } from "react";
import { Mic, Send, Square, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useVoiceRecording } from "@/hooks/useVoiceRecording";
import { cn } from "@/lib/utils";

interface VoiceInputProps {
  onSendMessage: (message: string, isVoice?: boolean) => void;
  disabled?: boolean;
  language: string;
}

const VoiceInput = ({ onSendMessage, disabled, language }: VoiceInputProps) => {
  const [textInput, setTextInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  const {
    isRecording,
    isProcessing,
    startRecording,
    stopRecording,
    recordingTime
  } = useVoiceRecording({
    onTranscription: (text) => {
      onSendMessage(text, true);
    },
    language
  });

  const handleSendText = () => {
    if (textInput.trim() && !disabled) {
      onSendMessage(textInput.trim());
      setTextInput("");
      textareaRef.current?.focus();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendText();
    }
  };

  const formatRecordingTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="border-t bg-background p-4">
      <div className="max-w-4xl mx-auto">
        {/* Recording State */}
        {(isRecording || isProcessing) && (
          <div className="mb-4 p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-3 h-3 rounded-full",
                  isRecording ? "bg-red-500 animate-pulse" : "bg-primary"
                )}>
                </div>
                <span className="text-sm font-medium">
                  {isProcessing ? "Processing your voice..." : `Recording... ${formatRecordingTime(recordingTime)}`}
                </span>
              </div>
              
              {isRecording && (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={stopRecording}
                  className="gap-2"
                >
                  <Square className="h-4 w-4" />
                  Stop
                </Button>
              )}
            </div>
            
            {isProcessing && (
              <div className="mt-2">
                <Loader2 className="h-4 w-4 animate-spin" />
              </div>
            )}
          </div>
        )}

        {/* Input Area */}
        <div className="flex gap-2 items-end">
          {/* Text Input */}
          <div className="flex-1 relative">
            <Textarea
              ref={textareaRef}
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type your symptoms or health concerns..."
              className="min-h-[50px] max-h-32 resize-none pr-12"
              disabled={disabled || isRecording || isProcessing}
            />
            
            {/* Send Button (Text) */}
            <Button
              onClick={handleSendText}
              disabled={!textInput.trim() || disabled || isRecording || isProcessing}
              size="sm"
              className="absolute right-2 bottom-2 h-8 w-8 p-0 bg-gradient-healthcare"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>

          {/* Voice Button */}
          <Button
            onClick={isRecording ? stopRecording : startRecording}
            disabled={disabled || isProcessing}
            size="lg"
            className={cn(
              "h-12 w-12 p-0 rounded-full",
              isRecording 
                ? "bg-red-500 hover:bg-red-600" 
                : "bg-gradient-healthcare hover:opacity-90"
            )}
          >
            {isProcessing ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : isRecording ? (
              <Square className="h-5 w-5" />
            ) : (
              <Mic className="h-5 w-5" />
            )}
          </Button>
        </div>

        {/* Quick Reply Suggestions */}
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            "I have a headache",
            "Feeling nauseous",
            "Chest pain",
            "Fever and chills",
            "Stomach ache"
          ].map((suggestion) => (
            <Button
              key={suggestion}
              variant="outline"
              size="sm"
              onClick={() => {
                setTextInput(suggestion);
                textareaRef.current?.focus();
              }}
              disabled={disabled || isRecording || isProcessing}
              className="text-xs"
            >
              {suggestion}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VoiceInput;