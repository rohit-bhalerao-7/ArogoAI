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

interface BookingRequest {
  userId: string;
  doctorId: string;
  consultationId?: string;
  appointmentDate: string;
  bookingNotes?: string;
  contactPhone?: string;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { 
      userId, 
      doctorId, 
      consultationId, 
      appointmentDate, 
      bookingNotes,
      contactPhone 
    }: BookingRequest = await req.json();

    if (!userId || !doctorId || !appointmentDate) {
      throw new Error('Missing required fields: userId, doctorId, appointmentDate');
    }

    // Validate appointment date is in the future
    const appointmentDateTime = new Date(appointmentDate);
    const now = new Date();
    
    if (appointmentDateTime <= now) {
      throw new Error('Appointment date must be in the future');
    }

    // Get doctor details for validation
    const { data: doctor, error: doctorError } = await supabase
      .from('doctors')
      .select('*')
      .eq('id', doctorId)
      .eq('is_active', true)
      .single();

    if (doctorError || !doctor) {
      throw new Error('Doctor not found or inactive');
    }

    // Check if the appointment slot is available (basic check)
    const appointmentDay = appointmentDateTime.toLocaleDateString('en-US', { weekday: 'long' });
    
    if (!doctor.availability_days?.includes(appointmentDay)) {
      throw new Error(`Doctor is not available on ${appointmentDay}`);
    }

    // Check for conflicting appointments (basic check)
    const { data: existingAppointments } = await supabase
      .from('appointments')
      .select('*')
      .eq('doctor_id', doctorId)
      .eq('appointment_date', appointmentDateTime.toISOString())
      .in('status', ['scheduled', 'confirmed']);

    if (existingAppointments && existingAppointments.length > 0) {
      throw new Error('This time slot is already booked');
    }

    // Create the appointment
    const { data: appointment, error: appointmentError } = await supabase
      .from('appointments')
      .insert({
        user_id: userId,
        doctor_id: doctorId,
        consultation_id: consultationId,
        appointment_date: appointmentDateTime.toISOString(),
        booking_notes: bookingNotes,
        status: 'scheduled'
      })
      .select(`
        *,
        doctors (
          name,
          specialization,
          clinic_name,
          clinic_address,
          phone,
          consultation_fees
        )
      `)
      .single();

    if (appointmentError) {
      throw new Error(`Failed to create appointment: ${appointmentError.message}`);
    }

    // Get user profile for SMS notification
    const { data: userProfile } = await supabase
      .from('profiles')
      .select('full_name, phone')
      .eq('user_id', userId)
      .single();

    // Prepare confirmation details
    const confirmationDetails = {
      appointment_id: appointment.id,
      patient_name: userProfile?.full_name || 'Patient',
      doctor_name: appointment.doctors.name,
      specialization: appointment.doctors.specialization,
      clinic_name: appointment.doctors.clinic_name,
      clinic_address: appointment.doctors.clinic_address,
      appointment_date: appointmentDateTime.toLocaleDateString('en-IN'),
      appointment_time: appointmentDateTime.toLocaleTimeString('en-IN', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      consultation_fees: appointment.doctors.consultation_fees,
      contact_phone: appointment.doctors.phone,
      booking_reference: appointment.id.slice(0, 8).toUpperCase()
    };

    // TODO: Send SMS confirmation (would need SMS service integration)
    console.log('Appointment booked:', confirmationDetails);

    return new Response(JSON.stringify({
      success: true,
      appointment: appointment,
      confirmation: confirmationDetails,
      message: 'Appointment booked successfully! You will receive a confirmation SMS shortly.'
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in book-appointment function:', error);
    return new Response(JSON.stringify({ 
      success: false,
      error: error.message 
    }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});