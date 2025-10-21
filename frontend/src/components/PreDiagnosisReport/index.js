// src/components/PreDiagnosisReport/index.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Paper,
  Box,
  Typography,
  Chip,
  Card,
  CardContent,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Alert,
  CircularProgress,
  IconButton,
  Tooltip,
  Avatar,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Warning as WarningIcon,
  LocalHospital as HospitalIcon,
  Assignment as AssignmentIcon,
  Schedule as ScheduleIcon,
  LocationOn as LocationIcon,
  Phone as PhoneIcon,
  Download as DownloadIcon,
  Share as ShareIcon,
  Print as PrintIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

// Styled components
const ReportContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  marginBottom: theme.spacing(2),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.spacing(2),
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
}));

const SeverityChip = styled(Chip)(({ severity, theme }) => ({
  fontWeight: 'bold',
  ...(severity === 'high' && {
    backgroundColor: theme.palette.error.main,
    color: theme.palette.error.contrastText,
  }),
  ...(severity === 'medium' && {
    backgroundColor: theme.palette.warning.main,
    color: theme.palette.warning.contrastText,
  }),
  ...(severity === 'low' && {
    backgroundColor: theme.palette.success.main,
    color: theme.palette.success.contrastText,
  }),
}));

const ActionCard = styled(Card)(({ urgency, theme }) => ({
  marginBottom: theme.spacing(2),
  borderLeft: `4px solid ${
    urgency === 'urgent' ? theme.palette.error.main :
    urgency === 'recommended' ? theme.palette.warning.main :
    theme.palette.info.main
  }`,
  transition: 'transform 0.2s ease-in-out',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: theme.shadows[4],
  },
}));

const PreDiagnosisReport = ({ 
  consultationData, 
  onScheduleAppointment, 
  onFindDoctors,
  onShareReport 
}) => {
  const [reportData, setReportData] = useState(null);
  const [isGenerating, setIsGenerating] = useState(true);
  const [error, setError] = useState(null);
  const [expandedSection, setExpandedSection] = useState('symptoms');

  const generateReport = useCallback(async () => {
    try {
      setIsGenerating(true);
      setError(null);

      // Simulate AI analysis of consultation data
      // In production, this would call your AI service
      await new Promise(resolve => setTimeout(resolve, 2000));

      const mockReport = {
        consultationId: consultationData?.consultationId || 'CONS_' + Date.now(),
        timestamp: new Date(),
        patientData: {
          age: consultationData?.age || 'Not specified',
          gender: consultationData?.gender || 'Not specified',
          language: consultationData?.language || 'Hindi/English',
        },
        symptoms: [
          { name: 'Fever', severity: 'high', duration: '3 days', notes: 'High grade fever >101°F' },
          { name: 'Headache', severity: 'medium', duration: '2 days', notes: 'Frontal headache, moderate intensity' },
          { name: 'Body ache', severity: 'low', duration: '1 day', notes: 'Generalized body ache' },
        ],
        possibleConditions: [
          {
            condition: 'Viral Fever',
            probability: 85,
            description: 'Common viral infection causing fever and associated symptoms',
            urgency: 'recommended',
          },
          {
            condition: 'Dengue Fever',
            probability: 15,
            description: 'Mosquito-borne viral infection - requires immediate medical attention',
            urgency: 'urgent',
          },
        ],
        recommendations: {
          immediate: [
            'Monitor temperature every 4 hours',
            'Stay hydrated - drink 3-4 liters of water daily',
            'Take paracetamol 500mg every 6 hours for fever',
            'Complete bed rest',
          ],
          followUp: [
            'Consult doctor if fever persists for more than 5 days',
            'Seek immediate medical attention if temperature >103°F',
            'Watch for warning signs: persistent vomiting, severe headache, difficulty breathing',
          ],
          lifestyle: [
            'Eat light, easily digestible food',
            'Avoid crowded places to prevent spread',
            'Maintain good hygiene',
          ],
        },
        redFlags: [
          'Temperature >103°F (39.4°C)',
          'Persistent vomiting',
          'Severe headache with neck stiffness',
          'Difficulty breathing',
          'Blood in vomit or stool',
        ],
        nextSteps: {
          doctorConsultation: {
            required: true,
            urgency: 'within 24 hours',
            specialty: 'General Medicine',
            reason: 'High fever with associated symptoms needs medical evaluation',
          },
          tests: [
            { name: 'Complete Blood Count (CBC)', urgency: 'recommended' },
            { name: 'Dengue NS1 Antigen', urgency: 'if fever persists' },
            { name: 'Malaria Test', urgency: 'if in endemic area' },
          ],
        },
        confidence: 82,
        languageSupport: {
          reportAvailable: ['Hindi', 'English', 'Bengali', 'Telugu', 'Tamil'],
          currentLanguage: consultationData?.language || 'Hindi/English',
        },
      };

      setReportData(mockReport);
    } catch (err) {
      setError('Failed to generate report. Please try again.');
      console.error('Report generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  }, [consultationData]);

  useEffect(() => {
    generateReport();
  }, [generateReport]);

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpandedSection(isExpanded ? panel : false);
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high': return <ErrorIcon color="error" />;
      case 'medium': return <WarningIcon color="warning" />;
      case 'low': return <InfoIcon color="info" />;
      default: return <InfoIcon />;
    }
  };

  const downloadReport = () => {
    // Generate PDF or export functionality
    console.log('Downloading report...');
    // Implementation would use libraries like jsPDF or react-pdf
  };

  const printReport = () => {
    window.print();
  };

  if (isGenerating) {
    return (
      <Container maxWidth="md">
        <ReportContainer>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 4 }}>
            <CircularProgress size={60} sx={{ mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              Generating Your Pre-Diagnosis Report
            </Typography>
            <Typography variant="body2" color="text.secondary" textAlign="center">
              Our AI is analyzing your consultation data to provide personalized health insights...
            </Typography>
          </Box>
        </ReportContainer>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md">
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
        <Button variant="contained" onClick={generateReport}>
          Retry
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <ReportContainer>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              Pre-Diagnosis Report
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Consultation ID: {reportData.consultationId}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Generated: {reportData.timestamp.toLocaleString()}
            </Typography>
          </Box>
          <Box>
            <Tooltip title="Download Report">
              <IconButton onClick={downloadReport}>
                <DownloadIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Print Report">
              <IconButton onClick={printReport}>
                <PrintIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Share Report">
              <IconButton onClick={onShareReport}>
                <ShareIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {/* AI Confidence Score */}
        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="body2">
            <strong>AI Confidence Score: {reportData.confidence}%</strong>
            <br />
            This report is generated by AI analysis and should be used as a preliminary assessment only. 
            Please consult a qualified healthcare professional for accurate diagnosis and treatment.
          </Typography>
        </Alert>

        {/* Symptoms Analysis */}
        <Accordion 
          expanded={expandedSection === 'symptoms'} 
          onChange={handleAccordionChange('symptoms')}
          sx={{ mb: 2 }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">Reported Symptoms</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={2}>
              {reportData.symptoms.map((symptom, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Card variant="outlined">
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        {getSeverityIcon(symptom.severity)}
                        <Typography variant="h6" sx={{ ml: 1 }}>
                          {symptom.name}
                        </Typography>
                      </Box>
                      <SeverityChip 
                        label={symptom.severity.toUpperCase()} 
                        severity={symptom.severity}
                        size="small"
                        sx={{ mb: 1 }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        Duration: {symptom.duration}
                      </Typography>
                      <Typography variant="body2">
                        {symptom.notes}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </AccordionDetails>
        </Accordion>

        {/* Possible Conditions */}
        <Accordion 
          expanded={expandedSection === 'conditions'} 
          onChange={handleAccordionChange('conditions')}
          sx={{ mb: 2 }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">Possible Medical Conditions</Typography>
          </AccordionSummary>
          <AccordionDetails>
            {reportData.possibleConditions.map((condition, index) => (
              <ActionCard key={index} urgency={condition.urgency}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="h6">{condition.condition}</Typography>
                    <Chip 
                      label={`${condition.probability}% match`} 
                      color={condition.probability > 70 ? 'error' : condition.probability > 40 ? 'warning' : 'default'}
                    />
                  </Box>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {condition.description}
                  </Typography>
                  {condition.urgency === 'urgent' && (
                    <Alert severity="error" size="small">
                      <strong>Requires immediate medical attention</strong>
                    </Alert>
                  )}
                </CardContent>
              </ActionCard>
            ))}
          </AccordionDetails>
        </Accordion>

        {/* Recommendations */}
        <Accordion 
          expanded={expandedSection === 'recommendations'} 
          onChange={handleAccordionChange('recommendations')}
          sx={{ mb: 2 }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">Recommendations</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={3}>
              <Grid item xs={12} md={4}>
                <Typography variant="h6" color="error" gutterBottom>
                  <ScheduleIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                  Immediate Actions
                </Typography>
                <List dense>
                  {reportData.recommendations.immediate.map((item, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <CheckCircleIcon color="error" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary={item} />
                    </ListItem>
                  ))}
                </List>
              </Grid>
              
              <Grid item xs={12} md={4}>
                <Typography variant="h6" color="warning.main" gutterBottom>
                  <AssignmentIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                  Follow-up Care
                </Typography>
                <List dense>
                  {reportData.recommendations.followUp.map((item, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <CheckCircleIcon color="warning" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary={item} />
                    </ListItem>
                  ))}
                </List>
              </Grid>
              
              <Grid item xs={12} md={4}>
                <Typography variant="h6" color="info.main" gutterBottom>
                  <InfoIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                  Lifestyle
                </Typography>
                <List dense>
                  {reportData.recommendations.lifestyle.map((item, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <CheckCircleIcon color="info" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary={item} />
                    </ListItem>
                  ))}
                </List>
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>

        {/* Red Flags */}
        <Accordion 
          expanded={expandedSection === 'redflags'} 
          onChange={handleAccordionChange('redflags')}
          sx={{ mb: 2 }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" color="error">
              <WarningIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
              Warning Signs - Seek Immediate Medical Attention
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Alert severity="error" sx={{ mb: 2 }}>
              If you experience any of these symptoms, contact emergency services or visit the nearest hospital immediately:
            </Alert>
            <List>
              {reportData.redFlags.map((flag, index) => (
                <ListItem key={index}>
                  <ListItemIcon>
                    <ErrorIcon color="error" />
                  </ListItemIcon>
                  <ListItemText 
                    primary={flag}
                    primaryTypographyProps={{ fontWeight: 'bold' }}
                  />
                </ListItem>
              ))}
            </List>
          </AccordionDetails>
        </Accordion>

        {/* Next Steps */}
        <Accordion 
          expanded={expandedSection === 'nextsteps'} 
          onChange={handleAccordionChange('nextsteps')}
          sx={{ mb: 2 }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">Recommended Next Steps</Typography>
          </AccordionSummary>
          <AccordionDetails>
            {/* Doctor Consultation */}
            <ActionCard urgency="recommended">
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                    <HospitalIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="h6">Doctor Consultation Required</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {reportData.nextSteps.doctorConsultation.urgency} • {reportData.nextSteps.doctorConsultation.specialty}
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="body2" paragraph>
                  {reportData.nextSteps.doctorConsultation.reason}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button 
                    variant="contained" 
                    color="primary"
                    onClick={onScheduleAppointment}
                    startIcon={<ScheduleIcon />}
                  >
                    Schedule Appointment
                  </Button>
                  <Button 
                    variant="outlined"
                    onClick={onFindDoctors}
                    startIcon={<LocationIcon />}
                  >
                    Find Nearby Doctors
                  </Button>
                </Box>
              </CardContent>
            </ActionCard>

            {/* Recommended Tests */}
            <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
              Recommended Medical Tests
            </Typography>
            {reportData.nextSteps.tests.map((test, index) => (
              <Card key={index} variant="outlined" sx={{ mb: 1 }}>
                <CardContent sx={{ py: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="body1">{test.name}</Typography>
                    <Chip 
                      label={test.urgency} 
                      size="small" 
                      color={test.urgency === 'recommended' ? 'primary' : 'default'}
                    />
                  </Box>
                </CardContent>
              </Card>
            ))}
          </AccordionDetails>
        </Accordion>

        {/* Emergency Contact */}
        <Alert severity="warning" sx={{ mt: 3 }}>
          <Typography variant="body2">
            <strong>Emergency Contact: </strong>
            <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', ml: 1 }}>
              <PhoneIcon fontSize="small" sx={{ mr: 0.5 }} />
              108 (Ambulance) | 102 (Medical Emergency)
            </Box>
          </Typography>
        </Alert>

        {/* Disclaimer */}
        <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
          <Typography variant="caption" color="text.secondary">
            <strong>Medical Disclaimer:</strong> This report is generated by AI and is for informational purposes only. 
            It should not be considered as a substitute for professional medical advice, diagnosis, or treatment. 
            Always seek the advice of your physician or other qualified health provider with any questions you may have 
            regarding a medical condition.
          </Typography>
        </Box>
      </ReportContainer>
    </Container>
  );
};

export default PreDiagnosisReport;