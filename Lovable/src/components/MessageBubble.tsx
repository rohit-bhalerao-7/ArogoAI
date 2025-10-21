import { useState } from "react";
import { Play, Pause, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: string;
  isUser: boolean;
  timestamp: string;
  audioUrl?: string | null;
}

const MessageBubble = ({ message, isUser, timestamp, audioUrl }: MessageBubbleProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const handlePlayAudio = async () => {
    if (!audioUrl) return;
    
    try {
      setIsPlaying(true);
      const audio = new Audio(audioUrl);
      audio.onended = () => setIsPlaying(false);
      audio.onerror = () => setIsPlaying(false);
      await audio.play();
    } catch (error) {
      console.error('Error playing audio:', error);
      setIsPlaying(false);
    }
  };

  return (
    <div className={cn("flex w-full", isUser ? "justify-end" : "justify-start")}>
      <div className={cn("max-w-[85%] sm:max-w-md", isUser ? "order-1" : "order-2")}>
        <div
          className={cn(
            "rounded-2xl px-4 py-3 shadow-sm",
            isUser
              ? "bg-gradient-healthcare text-white rounded-br-md"
              : "bg-card border rounded-bl-md"
          )}
        >
          {/* Audio Message Indicator */}
          {audioUrl && (
            <div className="flex items-center gap-2 mb-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handlePlayAudio}
                className={cn(
                  "p-1 h-auto",
                  isUser ? "text-white hover:bg-white/20" : "text-primary hover:bg-primary/10"
                )}
              >
                {isPlaying ? (
                  <Pause className="h-3 w-3" />
                ) : (
                  <Play className="h-3 w-3" />
                )}
              </Button>
              <Volume2 className={cn("h-3 w-3", isUser ? "text-white" : "text-primary")} />
              <span className={cn("text-xs", isUser ? "text-white/80" : "text-muted-foreground")}>
                Voice message
              </span>
            </div>
          )}

          {/* Message Text */}
          <p className={cn(
            "text-sm leading-relaxed whitespace-pre-wrap",
            isUser ? "text-white" : "text-foreground"
          )}>
            {message}
          </p>

          {/* Timestamp */}
          <p className={cn(
            "text-xs mt-2 text-right",
            isUser ? "text-white/70" : "text-muted-foreground"
          )}>
            {formatTime(timestamp)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;