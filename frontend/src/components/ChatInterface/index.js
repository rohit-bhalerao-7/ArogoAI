// src/components/ChatInterface/index.js - Modern Chat Interface with WebSocket
import React, { useState, useEffect, useRef } from 'react';
import { styled } from '@mui/material/styles';
import {
  Box,
  TextField,
  Typography,
  IconButton,
  CircularProgress,
  Paper,
  InputAdornment,
  Chip,
  Alert,
} from '@mui/material';
import {
  Send,
  Mic,
  Stop,
  SmartToy,
  Circle,
} from '@mui/icons-material';
import MessageBubble from './MessageBubble';
import VoiceVisualizer from './VoiceVisualizer';

// Modern Chat Container - Full height, clean design
const ChatContainer = styled(Box)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  background: '#ffffff',
  position: 'relative',
}));

// Connection Status Indicator
const StatusIndicator = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  padding: theme.spacing(1, 2),
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
  borderRadius: '0 0 12px 12px',
  position: 'sticky',
  top: 0,
  zIndex: 10,
}));

// Messages area with modern styling
const MessagesArea = styled(Box)(({ theme }) => ({
  flex: 1,
  overflowY: 'auto',
  padding: theme.spacing(2, 3),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.5),
  background: 'linear-gradient(180deg, #fafbfc 0%, #ffffff 100%)',
  '&::-webkit-scrollbar': {
    width: '6px',
  },
  '&::-webkit-scrollbar-track': {
    background: 'transparent',
  },
  '&::-webkit-scrollbar-thumb': {
    background: 'rgba(148, 163, 184, 0.3)',
    borderRadius: '3px',
    '&:hover': {
      background: 'rgba(148, 163, 184, 0.5)',
    },
  },
}));

// Input area with glassmorphism effect
const InputArea = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2, 3),
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderTop: '1px solid rgba(226, 232, 240, 0.8)',
  display: 'flex',
  alignItems: 'flex-end',
  gap: theme.spacing(1.5),
  position: 'sticky',
  bottom: 0,
  zIndex: 10,
}));

// Styled message input
const MessageInput = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.spacing(3),
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: 'rgba(248, 250, 252, 1)',
    },
    '&.Mui-focused': {
      backgroundColor: '#ffffff',
      boxShadow: '0 4px 20px rgba(79, 70, 229, 0.15)',
    },
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(226, 232, 240, 0.5)',
    borderWidth: '1px',
  },
  '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(79, 70, 229, 0.3)',
  },
  '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: '#4F46E5',
    borderWidth: '2px',
  },
}));

// Action button with modern styling
const ActionButton = styled(IconButton)(({ theme, variant }) => ({
  width: 48,
  height: 48,
  borderRadius: '50%',
  background: variant === 'recording'
    ? 'linear-gradient(135deg, #ef4444, #dc2626)'
    : 'linear-gradient(135deg, #4F46E5, #7C3AED)',
  color: 'white',
  boxShadow: variant === 'recording'
    ? '0 4px 16px rgba(239, 68, 68, 0.4)'
    : '0 4px 16px rgba(79, 70, 229, 0.4)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'scale(1.05)',
    boxShadow: variant === 'recording'
      ? '0 6px 20px rgba(239, 68, 68, 0.5)'
      : '0 6px 20px rgba(79, 70, 229, 0.5)',
  },
  '&:disabled': {
    background: 'rgba(148, 163, 184, 0.3)',
    color: 'rgba(148, 163, 184, 0.6)',
    transform: 'none',
    boxShadow: 'none',
  },
  ...(variant === 'recording' && {
    animation: 'pulse 1.5s infinite',
    '@keyframes pulse': {
      '0%': { transform: 'scale(1)' },
      '50%': { transform: 'scale(1.05)' },
      '100%': { transform: 'scale(1)' },
    },
  }),
}));

const WelcomeCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.spacing(2),
  background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.05), rgba(124, 58, 237, 0.05))',
  border: '1px solid rgba(79, 70, 229, 0.1)',
  textAlign: 'center',
  margin: theme.spacing(2, 0),
}));

const TypingIndicator = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  padding: theme.spacing(1.5, 2),
  background: 'rgba(79, 70, 229, 0.05)',
  borderRadius: theme.spacing(2),
  width: 'fit-content',
  marginLeft: theme.spacing(1),
}));

const ChatInterface = ({ consultationId, onError }) => {
  const [messages, setMessages] = useState([]);
  // Detect demo mode (heuristic: no real providers info available client-side; rely on env + offline)
  const isDemoMode = process.env.REACT_APP_DEMO_MODE === 'true' || !process.env.REACT_APP_API_URL;
  const [inputMessage, setInputMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('connecting'); // connecting, online, offline
  const messagesEndRef = useRef(null);
  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);
  const reconnectAttemptsRef = useRef(0);

  // WebSocket connection management
  useEffect(() => {
    if (!consultationId) return;

    const connectWebSocket = () => {
      try {
        setConnectionStatus('connecting');
        const wsUrl = `${process.env.REACT_APP_WS_URL || 'ws://localhost:8000'}/ws/${consultationId}`;
        console.log('Connecting to WebSocket:', wsUrl);
        
        wsRef.current = new WebSocket(wsUrl);

        wsRef.current.onopen = () => {
          console.log('WebSocket connected');
          setConnectionStatus('online');
          reconnectAttemptsRef.current = 0;
          
          // Clear any existing reconnect timeout
          if (reconnectTimeoutRef.current) {
            clearTimeout(reconnectTimeoutRef.current);
            reconnectTimeoutRef.current = null;
          }
        };

        wsRef.current.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            console.log('Received message:', data);
            
            if (data.type === 'bot' || data.type === 'ai_response') {
              const botMessage = {
                id: Date.now(),
                text: data.content || data.response || data.message,
                sender: 'bot',
                timestamp: new Date(),
                confidence: data.confidence,
                suggestions: data.suggestions
              };
              
              setMessages(prev => [...prev, botMessage]);
              setIsTyping(false);
              setIsProcessing(false);
            }
          } catch (error) {
            console.error('Error parsing WebSocket message:', error);
          }
        };

        wsRef.current.onclose = (event) => {
          console.log('WebSocket disconnected:', event.code, event.reason);
          setConnectionStatus('offline');
          
          // Attempt to reconnect with exponential backoff
          if (!event.wasClean && reconnectAttemptsRef.current < 5) {
            const delay = Math.min(1000 * Math.pow(2, reconnectAttemptsRef.current), 30000);
            reconnectAttemptsRef.current += 1;
            
            reconnectTimeoutRef.current = setTimeout(() => {
              console.log(`Attempting to reconnect (${reconnectAttemptsRef.current}/5)...`);
              connectWebSocket();
            }, delay);
          }
        };

        wsRef.current.onerror = (error) => {
          console.error('WebSocket error:', error);
          setConnectionStatus('offline');
        };

      } catch (error) {
        console.error('Failed to create WebSocket connection:', error);
        setConnectionStatus('offline');
      }
    };

    connectWebSocket();

    // Cleanup on unmount
    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [consultationId]);

  // Initialize chat with welcome message when connected
  useEffect(() => {
    if (connectionStatus === 'online' && messages.length === 0) {
      const welcomeMessage = {
        id: Date.now(),
        text: "Hello! I'm Dr. AROGO, your AI health assistant. I'm here to help with your medical consultation. Please describe your symptoms or health concerns, and I'll provide guidance based on medical knowledge.",
        sender: 'bot',
        timestamp: new Date(),
        type: 'welcome'
      };
      setMessages([welcomeMessage]);
    }
  }, [connectionStatus, messages.length]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isProcessing) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsProcessing(true);
    setIsTyping(true);

    try {
      // Send message via WebSocket if connected
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        const messageData = {
          type: 'user_message',
          content: userMessage.text,
          consultation_id: consultationId,
          timestamp: userMessage.timestamp.toISOString()
        };
        
        wsRef.current.send(JSON.stringify(messageData));
        console.log('Message sent via WebSocket:', messageData);
      } else {
        // Fallback to HTTP API if WebSocket is not available
        console.log('WebSocket not available, using HTTP fallback');
        await sendMessageViaAPI(userMessage.text);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setIsProcessing(false);
      setIsTyping(false);
      
      // Add error message
      const errorMessage = {
        id: Date.now() + 1,
        text: "I'm sorry, I'm having trouble responding right now. This might be because the server is offline. Please try again later.",
        sender: 'bot',
        timestamp: new Date(),
        type: 'error'
      };
      setMessages(prev => [...prev, errorMessage]);
      
      if (onError) {
        onError('Failed to send message. Please try again.');
      }
    }
  };

  const sendMessageViaAPI = async (message) => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000'}/api/consultation/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          consultation_id: consultationId,
          message: message
        })
      });

      if (response.ok) {
        const data = await response.json();
        const botMessage = {
          id: Date.now(),
          text: data.response || "Thank you for your message. Please continue describing your symptoms for a more accurate assessment.",
          sender: 'bot',
          timestamp: new Date(),
        };
        
        setMessages(prev => [...prev, botMessage]);
      } else {
        throw new Error('API request failed');
      }
    } catch (error) {
      console.error('API fallback failed:', error);
      throw error;
    } finally {
      setIsTyping(false);
      setIsProcessing(false);
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSendMessage();
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      // Simulate voice processing
      setIsProcessing(true);
      setTimeout(() => {
        setInputMessage("I have been experiencing headaches and dizziness since yesterday");
        setIsProcessing(false);
      }, 2000);
    } else {
      setIsRecording(true);
    }
  };

  const getStatusColor = () => {
    switch (connectionStatus) {
      case 'online': return '#4caf50';
      case 'connecting': return '#ff9800';
      case 'offline': return '#f44336';
      default: return '#9e9e9e';
    }
  };

  const getStatusText = () => {
    switch (connectionStatus) {
      case 'online': return 'Dr. AROGO Online';
      case 'connecting': return 'Connecting...';
      case 'offline': return 'Dr. AROGO Offline';
      default: return 'Unknown Status';
    }
  };

  return (
    <ChatContainer>
      {/* Connection Status Header */}
      <StatusIndicator>
        <Circle sx={{ color: getStatusColor(), fontSize: 12 }} />
        <Typography variant="body2" fontWeight="500" color="text.primary">
          {getStatusText()}
        </Typography>
        {isDemoMode && (
          <Chip 
            label="Demo Mode" 
            size="small" 
            color="primary" 
            variant="outlined"
            sx={{ ml: 1, fontWeight: 500 }}
          />
        )}
        {connectionStatus === 'offline' && (
          <Chip 
            label="Offline Mode" 
            size="small" 
            color="error" 
            variant="outlined"
            sx={{ ml: 'auto' }}
          />
        )}
      </StatusIndicator>

      <MessagesArea>
        {messages.length === 0 && connectionStatus === 'connecting' && (
          <WelcomeCard elevation={0}>
            <CircularProgress size={40} sx={{ color: '#4F46E5', mb: 2 }} />
            <Typography variant="h6" fontWeight="600" gutterBottom>
              Connecting to Dr. AROGO
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Please wait while we establish connection...
            </Typography>
          </WelcomeCard>
        )}

        {messages.length === 0 && connectionStatus === 'offline' && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="body2" fontWeight="500">
              Dr. AROGO is currently offline
            </Typography>
            <Typography variant="body2">
              Please check your internet connection or try again later. Some features may be limited.
            </Typography>
          </Alert>
        )}

        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={{
              ...message,
              content: message.text,
              type: message.sender
            }}
          />
        ))}

        {isTyping && (
          <TypingIndicator>
            <SmartToy sx={{ fontSize: 16, color: '#4F46E5' }} />
            <Typography variant="body2" color="text.secondary">
              Dr. AROGO is typing...
            </Typography>
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              {[1, 2, 3].map((dot) => (
                <Box
                  key={dot}
                  sx={{
                    width: 4,
                    height: 4,
                    borderRadius: '50%',
                    backgroundColor: '#4F46E5',
                    animation: 'bounce 1.4s ease-in-out infinite both',
                    animationDelay: `${dot * 0.16}s`,
                    '@keyframes bounce': {
                      '0%, 80%, 100%': { transform: 'scale(0)' },
                      '40%': { transform: 'scale(1)' },
                    },
                  }}
                />
              ))}
            </Box>
          </TypingIndicator>
        )}

        <div ref={messagesEndRef} />
      </MessagesArea>

      {/* Input Area */}
      <InputArea>
        {/* Voice Recording Button */}
        <ActionButton
          variant={isRecording ? 'recording' : 'default'}
          onClick={toggleRecording}
          disabled={isProcessing || connectionStatus === 'offline'}
          aria-label={isRecording ? 'Stop recording' : 'Start voice recording'}
        >
          {isRecording ? <Stop /> : <Mic />}
        </ActionButton>

        {/* Message Input */}
        <MessageInput
          fullWidth
          multiline
          maxRows={4}
          placeholder={connectionStatus === 'offline' ? 'Currently offline - limited functionality' : 'Describe your symptoms or ask a question...'}
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isProcessing || isRecording}
          aria-label="Medical consultation message input"
          aria-describedby="chat-input-help"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                {isProcessing && (
                  <CircularProgress size={20} sx={{ color: '#4F46E5', mr: 1 }} />
                )}
              </InputAdornment>
            ),
          }}
        />

        {/* Send Button */}
        <ActionButton
          onClick={handleSendMessage}
          disabled={!inputMessage.trim() || isProcessing || isRecording}
          aria-label="Send message"
        >
          <Send />
        </ActionButton>
      </InputArea>

      {/* Voice Visualizer (shown when recording) */}
      {isRecording && <VoiceVisualizer />}
    </ChatContainer>
  );
};

export default ChatInterface;