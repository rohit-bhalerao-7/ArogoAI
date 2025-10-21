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

interface ReportRequest {
  consultationId: string;
  diagnosisId?: string;
  format?: 'json' | 'html' | 'pdf';
}

const generateHTMLReport = (reportData: any): string => {
  const { consultation, diagnosis, messages, userProfile, doctorRecommendations } = reportData;
  
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>ArogoAI Health Assessment Report</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
    .header { text-align: center; border-bottom: 2px solid #007acc; padding-bottom: 10px; }
    .section { margin: 20px 0; }
    .urgency-high { color: #d32f2f; font-weight: bold; }
    .urgency-medium { color: #f57c00; font-weight: bold; }
    .urgency-low { color: #388e3c; font-weight: bold; }
    .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #ccc; font-size: 0.9em; color: #666; }
    ul { padding-left: 20px; }
    .conversation { background: #f5f5f5; padding: 15px; border-radius: 5px; }
    .message { margin: 10px 0; }
    .user-message { color: #1976d2; }
    .ai-message { color: #388e3c; }
  </style>
</head>
<body>
  <div class="header">
    <h1>ArogoAI Health Assessment Report</h1>
    <p>Generated on: ${new Date().toLocaleDateString('en-IN')}</p>
    <p>Report ID: #${consultation.id.slice(0, 8).toUpperCase()}</p>
  </div>

  <div class="section">
    <h2>Patient Information</h2>
    <p><strong>Name:</strong> ${userProfile?.full_name || 'Not provided'}</p>
    <p><strong>Phone:</strong> ${userProfile?.phone || 'Not provided'}</p>
    <p><strong>Preferred Language:</strong> ${userProfile?.preferred_language || 'English'}</p>
    ${userProfile?.medical_conditions?.length ? `<p><strong>Known Medical Conditions:</strong> ${userProfile.medical_conditions.join(', ')}</p>` : ''}
  </div>

  <div class="section">
    <h2>Consultation Summary</h2>
    <p><strong>Session Date:</strong> ${new Date(consultation.started_at).toLocaleDateString('en-IN')}</p>
    <p><strong>Duration:</strong> ${consultation.completed_at ? 
      Math.round((new Date(consultation.completed_at).getTime() - new Date(consultation.started_at).getTime()) / (1000 * 60)) + ' minutes' : 
      'Ongoing'}</p>
    <p><strong>Language Used:</strong> ${consultation.language_used}</p>
  </div>

  ${diagnosis ? `
  <div class="section">
    <h2>Assessment Results</h2>
    <p><strong>Urgency Level:</strong> <span class="urgency-${diagnosis.urgency_level}">${diagnosis.urgency_level.toUpperCase()}</span></p>
    <p><strong>Identified Symptoms:</strong></p>
    <ul>
      ${diagnosis.symptoms.map((symptom: string) => `<li>${symptom}</li>`).join('')}
    </ul>
    <p><strong>Preliminary Assessment:</strong></p>
    <p>${diagnosis.ai_diagnosis}</p>
    <p><strong>Recommendations:</strong></p>
    <ul>
      ${diagnosis.recommendations.map((rec: string) => `<li>${rec}</li>`).join('')}
    </ul>
    ${diagnosis.confidence_score ? `<p><strong>Assessment Confidence:</strong> ${(diagnosis.confidence_score * 100).toFixed(0)}%</p>` : ''}
  </div>
  ` : ''}

  ${doctorRecommendations?.length ? `
  <div class="section">
    <h2>Recommended Healthcare Providers</h2>
    ${doctorRecommendations.map((doctor: any) => `
      <div style="border: 1px solid #ddd; padding: 10px; margin: 10px 0; border-radius: 5px;">
        <h3>${doctor.name}</h3>
        <p><strong>Specialization:</strong> ${doctor.specialization}</p>
        <p><strong>Clinic:</strong> ${doctor.clinic_name}</p>
        <p><strong>Address:</strong> ${doctor.clinic_address}</p>
        <p><strong>Phone:</strong> ${doctor.phone}</p>
        <p><strong>Consultation Fee:</strong> ₹${doctor.consultation_fees}</p>
        <p><strong>Rating:</strong> ${doctor.rating}/5.0 (${doctor.total_reviews} reviews)</p>
      </div>
    `).join('')}
  </div>
  ` : ''}

  <div class="section">
    <h2>Conversation History</h2>
    <div class="conversation">
      ${messages.map((msg: any) => `
        <div class="message ${msg.sender_type}-message">
          <strong>${msg.sender_type === 'user' ? 'You' : 'ArogoAI'}:</strong> ${msg.message_text}
          <small style="color: #666;">(${new Date(msg.created_at).toLocaleString('en-IN')})</small>
        </div>
      `).join('')}
    </div>
  </div>

  <div class="footer">
    <h3>Important Disclaimer</h3>
    <p><strong>This report is for informational purposes only and does not constitute medical advice.</strong></p>
    <ul>
      <li>This assessment is based on AI analysis and should not replace professional medical consultation</li>
      <li>Always consult with qualified healthcare providers for proper diagnosis and treatment</li>
      <li>In case of emergency symptoms, contact emergency services immediately (108/102)</li>
      <li>This report is confidential and intended only for the patient and their healthcare providers</li>
    </ul>
    
    <p style="text-align: center; margin-top: 20px;">
      <strong>ArogoAI - Your Health Assistant</strong><br>
      Generated by AI for preliminary assessment only
    </p>
  </div>
</body>
</html>`;
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { consultationId, diagnosisId, format = 'json' }: ReportRequest = await req.json();

    if (!consultationId) {
      throw new Error('consultationId is required');
    }

    // Get consultation details
    const { data: consultation, error: consultationError } = await supabase
      .from('consultations')
      .select('*')
      .eq('id', consultationId)
      .single();

    if (consultationError || !consultation) {
      throw new Error('Consultation not found');
    }

    // Get diagnosis if exists
    let diagnosis = null;
    if (diagnosisId) {
      const { data: diagnosisData } = await supabase
        .from('diagnoses')
        .select('*')
        .eq('id', diagnosisId)
        .single();
      diagnosis = diagnosisData;
    } else {
      const { data: diagnosisData } = await supabase
        .from('diagnoses')
        .select('*')
        .eq('consultation_id', consultationId)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();
      diagnosis = diagnosisData;
    }

    // Get conversation messages
    const { data: messages } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('consultation_id', consultationId)
      .order('created_at', { ascending: true });

    // Get user profile
    const { data: userProfile } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', consultation.user_id)
      .single();

    // Get recommended doctors based on diagnosis
    let doctorRecommendations = [];
    if (diagnosis) {
      const { data: doctors } = await supabase
        .from('doctors')
        .select('*')
        .eq('is_active', true)
        .limit(3);
      doctorRecommendations = doctors || [];
    }

    const reportData = {
      consultation,
      diagnosis,
      messages: messages || [],
      userProfile,
      doctorRecommendations,
      generated_at: new Date().toISOString(),
      report_id: `ARG-${consultation.id.slice(0, 8).toUpperCase()}`
    };

    if (format === 'html') {
      const htmlContent = generateHTMLReport(reportData);
      return new Response(htmlContent, {
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'text/html' 
        },
      });
    }

    // Return JSON format by default
    return new Response(JSON.stringify(reportData), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in generate-report function:', error);
    return new Response(JSON.stringify({ 
      error: error.message 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});