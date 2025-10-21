// src/pages/FindDoctors.js
import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Avatar,
  Chip,
  Rating,
  CircularProgress,
  Alert,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Switch,
  FormControlLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Tooltip,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from '@mui/material';
import {
  LocationOn,
  Search,
  Phone,
  Schedule,
  Directions,
  FilterList,
  LocalHospital,
  AccessTime,
  Verified,
  Favorite,
  FavoriteBorder,
  CalendarToday,
  VideoCall,
  Warning,
  History,
  Info,
} from '@mui/icons-material';

// Modern three-panel layout styled components
const MainContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  height: '100vh',
  background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
  overflow: 'hidden',
}));

const LeftSidebar = styled(Paper)(({ theme }) => ({
  width: '320px',
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderRadius: '0 20px 20px 0',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  padding: theme.spacing(3),
  overflow: 'auto',
  position: 'relative',
}));

const MainSearchSection = styled(Box)(({ theme }) => ({
  flex: 1,
  padding: theme.spacing(3),
  overflow: 'auto',
  background: 'transparent',
}));

const RightSidebar = styled(Paper)(({ theme }) => ({
  width: '300px',
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderRadius: '20px 0 0 20px',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  padding: theme.spacing(3),
  overflow: 'auto',
}));

const ModernCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(20px)',
  borderRadius: theme.spacing(3),
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  marginBottom: theme.spacing(2),
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 15px 40px rgba(0, 0, 0, 0.12)',
  },
}));

const HeaderSection = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  marginBottom: theme.spacing(4),
  padding: theme.spacing(3),
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(20px)',
  borderRadius: theme.spacing(3),
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
}));

const ActionButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(3),
  padding: theme.spacing(1, 2),
  textTransform: 'none',
  fontWeight: 600,
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
  '&:hover': {
    background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)',
  },
}));

const SecondaryButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(3),
  padding: theme.spacing(1, 2),
  textTransform: 'none',
  fontWeight: 600,
  background: 'rgba(255, 255, 255, 0.9)',
  color: '#667eea',
  border: '2px solid #667eea',
  '&:hover': {
    background: '#667eea',
    color: 'white',
    transform: 'translateY(-2px)',
  },
}));

const ModernTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.spacing(3),
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(10px)',
    '& fieldset': {
      borderColor: 'rgba(102, 126, 234, 0.3)',
    },
    '&:hover fieldset': {
      borderColor: '#667eea',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#667eea',
    },
  },
}));

const SidebarSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  padding: theme.spacing(2),
  background: 'rgba(102, 126, 234, 0.05)',
  borderRadius: theme.spacing(2),
  border: '1px solid rgba(102, 126, 234, 0.1)',
}));

const FindDoctors = () => {
  const location = useLocation();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error] = useState(null);
  
  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [specialty, setSpecialty] = useState('general-medicine');
  const [maxDistance, setMaxDistance] = useState(10);
  const [consultationFeeRange, setConsultationFeeRange] = useState([0, 2000]);
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);
  const [emergencyMode, setEmergencyMode] = useState(false);

  // New state for enhanced features
  const [bookingDialog, setBookingDialog] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [favoritesDoctors, setFavoritesDoctors] = useState(new Set());
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [consultationType, setConsultationType] = useState('in-person');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Get consultation data if navigated from summary
  const consultationData = location.state?.consultationData;

  // Enhanced functions
  const handleBookAppointment = (doctor) => {
    setSelectedDoctor(doctor);
    setBookingDialog(true);
  };

  const handleFavoriteToggle = (doctorId) => {
    const newFavorites = new Set(favoritesDoctors);
    if (newFavorites.has(doctorId)) {
      newFavorites.delete(doctorId);
    } else {
      newFavorites.add(doctorId);
    }
    setFavoritesDoctors(newFavorites);
  };

  const handleBookingSubmit = () => {
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingDialog(false);
      setBookingSuccess(false);
      setSelectedDoctor(null);
      setAppointmentDate('');
      setAppointmentTime('');
    }, 2000);
  };

  // Generate mock doctors data
  const generateMockDoctors = useCallback(() => {
    const specialties = {
      'general-medicine': 'General Medicine',
      'pediatrics': 'Pediatrics',
      'cardiology': 'Cardiology',
      'dermatology': 'Dermatology',
      'orthopedics': 'Orthopedics',
      'neurology': 'Neurology',
      'gynecology': 'Gynecology',
    };

    const doctorNames = [
      { name: 'Dr. Rajesh Kumar Sharma', gender: 'male' },
      { name: 'Dr. Priya Agarwal', gender: 'female' },
      { name: 'Dr. Amit Singh', gender: 'male' },
      { name: 'Dr. Sunita Devi', gender: 'female' },
      { name: 'Dr. Vikram Malhotra', gender: 'male' },
      { name: 'Dr. Kavita Reddy', gender: 'female' },
      { name: 'Dr. Ravi Gupta', gender: 'male' },
      { name: 'Dr. Meera Joshi', gender: 'female' },
    ];

    const hospitals = [
      'AIIMS Delhi', 'Apollo Hospital', 'Fortis Healthcare', 'Max Hospital',
      'Medanta Hospital', 'BLK Hospital', 'Sir Ganga Ram Hospital', 'Safdarjung Hospital'
    ];

    const languages = ['Hindi', 'English', 'Bengali', 'Tamil', 'Telugu'];

    return Array.from({ length: 15 }, (_, index) => {
      const doctor = doctorNames[index % doctorNames.length];
      const specialtyKey = specialty || 'general-medicine';
      return {
        id: index + 1,
        name: doctor.name,
        specialty: specialties[specialtyKey],
        hospital: hospitals[index % hospitals.length],
        rating: (4.0 + Math.random() * 1.0).toFixed(1),
        reviewCount: Math.floor(50 + Math.random() * 200),
        experience: Math.floor(5 + Math.random() * 20),
        consultationFee: Math.floor(300 + Math.random() * 1200),
        distance: (Math.random() * maxDistance).toFixed(1),
        address: `Sector ${Math.floor(1 + Math.random() * 50)}, Delhi`,
        languages: languages.slice(0, 2 + Math.floor(Math.random() * 2)),
        availableToday: Math.random() > 0.3,
        nextAvailable: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000),
        badges: ['Verified', specialties[specialtyKey]],
        phone: `+91 ${Math.floor(7000000000 + Math.random() * 2999999999)}`,
        image: `https://images.unsplash.com/photo-${doctor.gender === 'male' ? '1612349317150' : '1559839734-2b71ea197ec2'}?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150`,
      };
    });
  }, [specialty, maxDistance]);

  // Initialize data
  useEffect(() => {
    const initializeData = async () => {
      setLoading(true);
      
      // Check for emergency mode based on consultation data
      if (consultationData?.diagnosis?.severityScore >= 8) {
        setEmergencyMode(true);
        setSpecialty('general-medicine');
      }

      // Generate mock data
      const mockDoctors = generateMockDoctors();
      setDoctors(mockDoctors);
      setLoading(false);
    };

    initializeData();
  }, [consultationData, generateMockDoctors]);

  // Filter doctors based on search and filters
  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doctor.hospital.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDistance = parseFloat(doctor.distance) <= maxDistance;
    const matchesFee = doctor.consultationFee >= consultationFeeRange[0] && 
                      doctor.consultationFee <= consultationFeeRange[1];
    const matchesAvailability = !showOnlyAvailable || doctor.availableToday;

    return matchesSearch && matchesDistance && matchesFee && matchesAvailability;
  });

  const handleCall = (phone) => {
    window.open(`tel:${phone}`, '_self');
  };

  const handleDirections = (address) => {
    const query = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/${query}`, '_blank');
  };

  const handleEmergencyCall = () => {
    window.open('tel:108', '_self');
  };

  // Loading state
  if (loading) {
    return (
      <MainContainer>
        <Box display="flex" justifyContent="center" alignItems="center" width="100%">
          <ModernCard sx={{ p: 4, textAlign: 'center' }}>
            <CircularProgress size={60} thickness={4} sx={{ color: '#667eea' }} />
            <Typography variant="h6" sx={{ mt: 2 }}>
              Finding doctors near you...
            </Typography>
          </ModernCard>
        </Box>
      </MainContainer>
    );
  }

  return (
    <MainContainer>
      {/* Left Sidebar - Filters & Search */}
      <LeftSidebar>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <LocalHospital sx={{ mr: 2, color: '#667eea', fontSize: 30 }} />
          <Typography variant="h5" sx={{ 
            fontWeight: 700,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Find Doctors
          </Typography>
        </Box>

        {/* Emergency Alert */}
        {emergencyMode && (
          <Alert 
            severity="error" 
            sx={{ mb: 3, borderRadius: 3 }}
            action={
              <Button size="small" color="inherit" onClick={handleEmergencyCall}>
                Call 108
              </Button>
            }
          >
            <Typography variant="body2">
              <strong>Emergency Detected:</strong> Consider immediate medical attention.
            </Typography>
          </Alert>
        )}

        {/* Search */}
        <SidebarSection>
          <Typography variant="h6" sx={{ mb: 2, color: '#667eea', fontWeight: 600 }}>
            Search
          </Typography>
          <ModernTextField
            fullWidth
            placeholder="Search doctors, hospitals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: '#667eea' }} />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />
        </SidebarSection>

        {/* Filters */}
        <SidebarSection>
          <Typography variant="h6" sx={{ mb: 2, color: '#667eea', fontWeight: 600 }}>
            <FilterList sx={{ mr: 1, verticalAlign: 'middle' }} />
            Filters
          </Typography>
          
          {/* Specialty */}
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Specialty</InputLabel>
            <Select
              value={specialty}
              label="Specialty"
              onChange={(e) => setSpecialty(e.target.value)}
              sx={{ borderRadius: 3 }}
            >
              <MenuItem value="general-medicine">General Medicine</MenuItem>
              <MenuItem value="pediatrics">Pediatrics</MenuItem>
              <MenuItem value="cardiology">Cardiology</MenuItem>
              <MenuItem value="dermatology">Dermatology</MenuItem>
              <MenuItem value="orthopedics">Orthopedics</MenuItem>
              <MenuItem value="neurology">Neurology</MenuItem>
              <MenuItem value="gynecology">Gynecology</MenuItem>
            </Select>
          </FormControl>

          {/* Distance */}
          <Typography gutterBottom sx={{ fontWeight: 600 }}>
            Distance: {maxDistance}km
          </Typography>
          <Slider
            value={maxDistance}
            onChange={(e, newValue) => setMaxDistance(newValue)}
            min={1}
            max={50}
            valueLabelDisplay="auto"
            sx={{ mb: 2, color: '#667eea' }}
          />

          {/* Consultation Fee */}
          <Typography gutterBottom sx={{ fontWeight: 600 }}>
            Fee: ₹{consultationFeeRange[0]} - ₹{consultationFeeRange[1]}
          </Typography>
          <Slider
            value={consultationFeeRange}
            onChange={(e, newValue) => setConsultationFeeRange(newValue)}
            min={0}
            max={3000}
            valueLabelDisplay="auto"
            sx={{ mb: 2, color: '#667eea' }}
          />

          {/* Available Today Toggle */}
          <FormControlLabel
            control={
              <Switch
                checked={showOnlyAvailable}
                onChange={(e) => setShowOnlyAvailable(e.target.checked)}
                sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#667eea' } }}
              />
            }
            label="Available Today Only"
          />
        </SidebarSection>

        {/* Quick Stats */}
        <SidebarSection>
          <Typography variant="h6" sx={{ mb: 2, color: '#667eea', fontWeight: 600 }}>
            Search Results
          </Typography>
          <Grid container spacing={1}>
            <Grid item xs={6}>
              <Box sx={{ textAlign: 'center', p: 1 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#667eea' }}>
                  {filteredDoctors.length}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Found
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Box sx={{ textAlign: 'center', p: 1 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#4caf50' }}>
                  {filteredDoctors.filter(d => d.availableToday).length}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Available
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </SidebarSection>
      </LeftSidebar>

      {/* Main Search Results */}
      <MainSearchSection>
        <HeaderSection>
          <Typography variant="h4" gutterBottom sx={{ 
            fontWeight: 700,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Healthcare Professionals Near You
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Connect with qualified doctors in your area
          </Typography>
        </HeaderSection>

        {error && (
          <Alert severity="warning" sx={{ mb: 3, borderRadius: 3 }}>
            {error}
          </Alert>
        )}

        {filteredDoctors.length === 0 ? (
          <ModernCard sx={{ p: 4, textAlign: 'center' }}>
            <LocalHospital sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              No doctors found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Try adjusting your search criteria or expanding the search radius.
            </Typography>
          </ModernCard>
        ) : (
          filteredDoctors.map((doctor) => (
            <ModernCard key={doctor.id}>
              <CardContent sx={{ p: 3 }}>
                <Grid container spacing={3} alignItems="center">
                  <Grid item xs={12} sm={2}>
                    <Avatar
                      src={doctor.image}
                      alt={doctor.name}
                      sx={{
                        width: 80,
                        height: 80,
                        mx: 'auto',
                        border: '3px solid #667eea',
                      }}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={7}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mr: 1 }}>
                        {doctor.name}
                      </Typography>
                      <Verified sx={{ color: '#667eea', fontSize: 20 }} />
                    </Box>
                    
                    <Typography variant="body1" color="primary.main" gutterBottom sx={{ fontWeight: 600 }}>
                      {doctor.specialty}
                    </Typography>
                    
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      <LocalHospital sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                      {doctor.hospital}
                    </Typography>
                    
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      <LocationOn sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                      {doctor.distance}km away • {doctor.address}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Rating value={parseFloat(doctor.rating)} readOnly precision={0.1} size="small" />
                      <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                        {doctor.rating} ({doctor.reviewCount} reviews)
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                      <Chip label={`₹${doctor.consultationFee}`} size="small" variant="outlined" />
                      <Chip label={`${doctor.experience}+ years`} size="small" variant="outlined" />
                      <Chip label={doctor.languages.join(', ')} size="small" variant="outlined" />
                    </Box>
                  </Grid>
                  
                  <Grid item xs={12} sm={3}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        {doctor.availableToday ? (
                          <Chip 
                            label="Available Today" 
                            color="success" 
                            size="small"
                            icon={<AccessTime />}
                          />
                        ) : (
                          <Chip 
                            label={`Next: ${doctor.nextAvailable.toLocaleDateString()}`}
                            color="default" 
                            size="small"
                            icon={<Schedule />}
                          />
                        )}
                        
                        <Tooltip title={favoritesDoctors.has(doctor.id) ? "Remove from favorites" : "Add to favorites"}>
                          <IconButton 
                            size="small"
                            onClick={() => handleFavoriteToggle(doctor.id)}
                            sx={{ 
                              color: favoritesDoctors.has(doctor.id) ? '#f44336' : '#999',
                              '&:hover': { transform: 'scale(1.1)' }
                            }}
                          >
                            {favoritesDoctors.has(doctor.id) ? <Favorite /> : <FavoriteBorder />}
                          </IconButton>
                        </Tooltip>
                      </Box>
                      
                      <ActionButton
                        fullWidth
                        size="small"
                        startIcon={<CalendarToday />}
                        onClick={() => handleBookAppointment(doctor)}
                      >
                        Book Appointment
                      </ActionButton>
                      
                      <SecondaryButton
                        fullWidth
                        size="small"
                        startIcon={<VideoCall />}
                        onClick={() => handleBookAppointment(doctor)}
                      >
                        Video Consult
                      </SecondaryButton>
                      
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button
                          variant="outlined"
                          size="small"
                          sx={{ flex: 1, borderRadius: 2 }}
                          onClick={() => handleCall(doctor.phone)}
                          startIcon={<Phone />}
                        >
                          Call
                        </Button>
                        <Button
                          variant="outlined"
                          size="small"
                          sx={{ flex: 1, borderRadius: 2 }}
                          onClick={() => handleDirections(doctor.address)}
                          startIcon={<Directions />}
                        >
                          Maps
                        </Button>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </ModernCard>
          ))
        )}
      </MainSearchSection>

      {/* Right Sidebar - Information & Help */}
      <RightSidebar>
        <Typography variant="h6" sx={{ mb: 3, color: '#667eea', fontWeight: 600 }}>
          <Info sx={{ mr: 1, verticalAlign: 'middle' }} />
          Health Information
        </Typography>

        {/* Emergency Information */}
        <SidebarSection>
          <Typography variant="h6" sx={{ mb: 2, color: '#f44336', fontWeight: 600 }}>
            <Warning sx={{ mr: 1, verticalAlign: 'middle' }} />
            Emergency Contacts
          </Typography>
          <List dense>
            <ListItem>
              <ListItemIcon>
                <Phone sx={{ color: '#f44336' }} />
              </ListItemIcon>
              <ListItemText 
                primary="Emergency Services"
                secondary="108 (Free)"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <LocalHospital sx={{ color: '#f44336' }} />
              </ListItemIcon>
              <ListItemText 
                primary="Ambulance"
                secondary="102 / 108"
              />
            </ListItem>
          </List>
        </SidebarSection>

        {/* Booking Tips */}
        <SidebarSection>
          <Typography variant="h6" sx={{ mb: 2, color: '#667eea', fontWeight: 600 }}>
            Booking Tips
          </Typography>
          <List dense>
            <ListItem>
              <ListItemIcon>
                <CalendarToday sx={{ color: '#667eea' }} />
              </ListItemIcon>
              <ListItemText 
                primary="Book in advance"
                secondary="Schedule appointments 1-2 days ahead"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <History sx={{ color: '#667eea' }} />
              </ListItemIcon>
              <ListItemText 
                primary="Prepare medical history"
                secondary="Keep previous reports ready"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <VideoCall sx={{ color: '#667eea' }} />
              </ListItemIcon>
              <ListItemText 
                primary="Try video consultation"
                secondary="Convenient for follow-ups"
              />
            </ListItem>
          </List>
        </SidebarSection>

        {/* Consultation Summary */}
        {consultationData && (
          <SidebarSection>
            <Typography variant="h6" sx={{ mb: 2, color: '#667eea', fontWeight: 600 }}>
              Your Consultation
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Based on your symptoms, we recommend:
            </Typography>
            <Chip 
              label={consultationData.diagnosis?.category || 'General Consultation'} 
              color="primary" 
              size="small"
              sx={{ mb: 1 }}
            />
            {emergencyMode && (
              <Alert severity="warning" sx={{ mt: 2 }}>
                <Typography variant="caption">
                  High severity detected. Please seek immediate medical attention.
                </Typography>
              </Alert>
            )}
          </SidebarSection>
        )}
      </RightSidebar>

      {/* Booking Dialog */}
      <Dialog open={bookingDialog} onClose={() => setBookingDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Book Appointment with {selectedDoctor?.name}
        </DialogTitle>
        <DialogContent>
          {bookingSuccess ? (
            <Box sx={{ textAlign: 'center', py: 3 }}>
              <Typography variant="h6" color="success.main" gutterBottom>
                Appointment Booked Successfully!
              </Typography>
              <Typography variant="body2" color="text.secondary">
                You will receive a confirmation SMS shortly.
              </Typography>
            </Box>
          ) : (
            <Box sx={{ pt: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Consultation Type</InputLabel>
                    <Select
                      value={consultationType}
                      label="Consultation Type"
                      onChange={(e) => setConsultationType(e.target.value)}
                    >
                      <MenuItem value="in-person">In-Person Visit</MenuItem>
                      <MenuItem value="video">Video Consultation</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    type="date"
                    label="Preferred Date"
                    value={appointmentDate}
                    onChange={(e) => setAppointmentDate(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    type="time"
                    label="Preferred Time"
                    value={appointmentTime}
                    onChange={(e) => setAppointmentTime(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        {!bookingSuccess && (
          <DialogActions>
            <Button onClick={() => setBookingDialog(false)}>Cancel</Button>
            <ActionButton onClick={handleBookingSubmit}>
              Confirm Booking
            </ActionButton>
          </DialogActions>
        )}
      </Dialog>
    </MainContainer>
  );
};

export default FindDoctors;

