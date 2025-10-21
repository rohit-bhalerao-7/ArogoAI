// src/components/ChatInterface/MessageBubble.js
import React from 'react';
import { Paper, Typography, Box, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';

const MessageContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: props => props.isUser ? 'flex-end' : 'flex-start',
  marginBottom: theme.spacing(1),
  width: '100%',
}));

const StyledPaper = styled(Paper)(({ theme, isUser }) => ({
  padding: theme.spacing(2),
  maxWidth: '70%',
  backgroundColor: isUser ? theme.palette.primary.main : theme.palette.grey[100],
  color: isUser ? theme.palette.primary.contrastText : theme.palette.text.primary,
  borderRadius: theme.spacing(2),
  borderTopRightRadius: isUser ? theme.spacing(0) : theme.spacing(2),
  borderTopLeftRadius: isUser ? theme.spacing(2) : theme.spacing(0),
}));

const SuggestedQuestionsContainer = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(1),
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1),
}));

const SuggestedQuestionChip = styled(Chip)(({ theme }) => ({
  borderRadius: theme.spacing(3),
  backgroundColor: 'rgba(79, 195, 247, 0.1)',
  color: theme.palette.primary.main,
  border: `1px solid rgba(79, 195, 247, 0.3)`,
  '&:hover': {
    backgroundColor: 'rgba(79, 195, 247, 0.2)',
    cursor: 'pointer',
  },
}));

const MessageBubble = ({ message, onSuggestedQuestion }) => {
  const isUser = message.type === 'user';

  return (
    <MessageContainer isUser={isUser}>
      <Box sx={{ maxWidth: '70%' }}>
        <StyledPaper isUser={isUser} elevation={1}>
          <Typography variant="body1">{message.content}</Typography>
        </StyledPaper>
        
        {!isUser && message.suggestedQuestions && message.suggestedQuestions.length > 0 && (
          <SuggestedQuestionsContainer>
            <Typography variant="caption" color="text.secondary" sx={{ width: '100%', mb: 1 }}>
              Try asking:
            </Typography>
            {message.suggestedQuestions.map((question, index) => (
              <SuggestedQuestionChip
                key={index}
                label={question}
                size="small"
                onClick={() => onSuggestedQuestion && onSuggestedQuestion(question)}
              />
            ))}
          </SuggestedQuestionsContainer>
        )}
      </Box>
    </MessageContainer>
  );
};

export default MessageBubble;