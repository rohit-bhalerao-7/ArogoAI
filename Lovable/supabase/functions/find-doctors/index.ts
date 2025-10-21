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

interface DoctorSearchRequest {
  location?: string;
  pincode?: string;
  specialization?: string;
  urgencyLevel?: 'low' | 'medium' | 'high' | 'emergency';
  consultationId?: string;
  maxDistance?: number;
}

const getSpecializationMapping = (symptoms: string[], aiDiagnosis: string): string => {
  const text = (symptoms.join(' ') + ' ' + aiDiagnosis).toLowerCase();
  
  // Basic specialization mapping
  if (text.includes('heart') || text.includes('chest pain') || text.includes('cardiac')) {
    return 'Cardiology';
  }
  if (text.includes('skin') || text.includes('rash') || text.includes('dermatitis')) {
    return 'Dermatology';
  }
  if (text.includes('bone') || text.includes('joint') || text.includes('fracture')) {
    return 'Orthopedics';
  }
  if (text.includes('child') || text.includes('baby') || text.includes('infant')) {
    return 'Pediatrics';
  }
  
  return 'General Medicine';
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { 
      location, 
      pincode, 
      specialization, 
      urgencyLevel = 'medium',
      consultationId,
      maxDistance = 50 
    }: DoctorSearchRequest = await req.json();

    let recommendedSpecialization = specialization;

    // If consultation ID provided, get diagnosis to suggest specialization
    if (consultationId && !specialization) {
      const { data: diagnosis } = await supabase
        .from('diagnoses')
        .select('symptoms, ai_diagnosis')
        .eq('consultation_id', consultationId)
        .single();

      if (diagnosis) {
        recommendedSpecialization = getSpecializationMapping(diagnosis.symptoms, diagnosis.ai_diagnosis);
      }
    }

    // Build query for doctors
    let query = supabase
      .from('doctors')
      .select('*')
      .eq('is_active', true);

    // Filter by location if provided
    if (pincode) {
      query = query.eq('location_pincode', pincode);
    } else if (location) {
      query = query.ilike('location_city', `%${location}%`);
    }

    // Filter by specialization
    if (recommendedSpecialization) {
      query = query.eq('specialization', recommendedSpecialization);
    }

    // Order by rating and availability
    query = query.order('rating', { ascending: false });

    const { data: doctors, error } = await query;

    if (error) {
      throw new Error(`Database error: ${error.message}`);
    }

    // Filter doctors based on current day availability
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    const availableDoctors = (doctors || []).filter(doctor => 
      doctor.availability_days?.includes(today)
    );

    // Prioritize doctors based on urgency level
    let prioritizedDoctors = availableDoctors;
    
    if (urgencyLevel === 'emergency' || urgencyLevel === 'high') {
      // For urgent cases, show all doctors regardless of availability
      prioritizedDoctors = doctors || [];
    }

    // Add distance calculation (mock for now)
    const doctorsWithDistance = prioritizedDoctors.map(doctor => ({
      ...doctor,
      estimated_distance: Math.floor(Math.random() * maxDistance) + 1, // Mock distance
      available_today: doctor.availability_days?.includes(today),
      next_available_slot: getNextAvailableSlot(doctor),
      urgency_priority: getUrgencyPriority(urgencyLevel, doctor)
    }));

    // Sort by urgency priority, then by distance
    doctorsWithDistance.sort((a, b) => {
      if (a.urgency_priority !== b.urgency_priority) {
        return b.urgency_priority - a.urgency_priority;
      }
      return a.estimated_distance - b.estimated_distance;
    });

    return new Response(JSON.stringify({
      doctors: doctorsWithDistance.slice(0, 10), // Return top 10
      recommended_specialization: recommendedSpecialization,
      search_criteria: {
        location: location || pincode,
        specialization: recommendedSpecialization,
        urgency_level: urgencyLevel
      },
      total_found: doctorsWithDistance.length
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in find-doctors function:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      doctors: [],
      recommended_specialization: 'General Medicine'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

function getNextAvailableSlot(doctor: any): string {
  // Mock function - in real implementation, would check actual appointments
  const availability = doctor.availability_hours;
  if (availability && availability.morning) {
    return `Today ${availability.morning}`;
  }
  return 'Contact clinic for availability';
}

function getUrgencyPriority(urgencyLevel: string, doctor: any): number {
  let priority = 0;
  
  // Base priority on urgency
  switch (urgencyLevel) {
    case 'emergency': priority += 100; break;
    case 'high': priority += 50; break;
    case 'medium': priority += 25; break;
    case 'low': priority += 10; break;
  }
  
  // Add bonus for high-rated doctors
  priority += (doctor.rating || 0) * 5;
  
  // Add bonus for immediate availability
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  if (doctor.availability_days?.includes(today)) {
    priority += 20;
  }
  
  return priority;
}