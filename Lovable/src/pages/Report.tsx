import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Download, Share2, Calendar, Phone, MapPin, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

interface Diagnosis {
  id: string;
  symptoms: string[];
  ai_diagnosis: string;
  urgency_level: string;
  recommendations: string[];
  confidence_score: number;
  created_at: string;
}

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  clinic_name: string;
  clinic_address: string;
  phone: string;
  consultation_fees: number;
  rating: number;
  total_reviews: number;
}

const Report = () => {
  const { consultationId } = useParams<{ consultationId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    const loadReport = async () => {
      if (!consultationId) return;

      try {
        // Check if diagnosis exists
        const { data: existingDiagnosis, error: diagnosisError } = await supabase
          .from('diagnoses')
          .select('*')
          .eq('consultation_id', consultationId)
          .single();

        if (existingDiagnosis) {
          setDiagnosis(existingDiagnosis);
          await loadDoctors();
        } else {
          // Generate diagnosis
          await generateDiagnosis();
        }
      } catch (error) {
        console.error('Error loading report:', error);
        toast({
          title: "Error",
          description: "Failed to load diagnosis report.",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    loadReport();
  }, [consultationId, toast]);

  const generateDiagnosis = async () => {
    if (!consultationId) return;

    try {
      setGenerating(true);

      // Get conversation messages
      const { data: messages, error: messagesError } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('consultation_id', consultationId)
        .order('created_at', { ascending: true });

      if (messagesError) throw messagesError;

      // Call AI diagnosis
      const { data, error } = await supabase.functions.invoke('ai-diagnosis', {
        body: {
          consultationId,
          messages: messages || []
        }
      });

      if (error) throw error;

      setDiagnosis({
        id: data.diagnosis_id,
        symptoms: data.symptoms,
        ai_diagnosis: data.preliminary_assessment,
        urgency_level: data.urgency_level,
        recommendations: data.recommendations,
        confidence_score: data.confidence_score,
        created_at: new Date().toISOString()
      });

      await loadDoctors();
    } catch (error) {
      console.error('Error generating diagnosis:', error);
      toast({
        title: "Error",
        description: "Failed to generate diagnosis. Please try again.",
        variant: "destructive"
      });
    } finally {
      setGenerating(false);
    }
  };

  const loadDoctors = async () => {
    try {
      const { data, error } = await supabase.functions.invoke('find-doctors', {
        body: {
          specialization: 'General Medicine',
          location: 'India'
        }
      });

      if (error) throw error;
      setDoctors(data.doctors || []);
    } catch (error) {
      console.error('Error loading doctors:', error);
    }
  };

  const downloadReport = async () => {
    if (!consultationId) return;

    try {
      const { data, error } = await supabase.functions.invoke('generate-report', {
        body: {
          consultationId,
          format: 'html'
        }
      });

      if (error) throw error;

      // Create blob and download
      const blob = new Blob([data], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ArogoAI-Report-${consultationId?.slice(0, 8)}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast({
        title: "Report Downloaded",
        description: "Your health report has been downloaded successfully."
      });
    } catch (error) {
      console.error('Error downloading report:', error);
      toast({
        title: "Error",
        description: "Failed to download report. Please try again.",
        variant: "destructive"
      });
    }
  };

  const getUrgencyColor = (level: string) => {
    switch (level) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  if (loading || generating) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-lg font-medium">
            {generating ? "Analyzing your symptoms..." : "Loading your report..."}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            This may take a moment
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-healthcare text-white px-4 py-4 shadow-healthcare">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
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
              <h1 className="font-semibold text-lg">Health Assessment Report</h1>
              <p className="text-xs opacity-90">Generated by ArogoAI</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={downloadReport}
              className="text-white hover:bg-white/10 flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Download</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/10 flex items-center gap-2"
            >
              <Share2 className="h-4 w-4" />
              <span className="hidden sm:inline">Share</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Diagnosis Results */}
        {diagnosis && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Assessment Results</span>
                <Badge variant={getUrgencyColor(diagnosis.urgency_level)}>
                  {diagnosis.urgency_level.toUpperCase()} PRIORITY
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Symptoms */}
              <div>
                <h3 className="font-semibold mb-2">Identified Symptoms</h3>
                <div className="flex flex-wrap gap-2">
                  {diagnosis.symptoms.map((symptom, index) => (
                    <Badge key={index} variant="outline">
                      {symptom}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Assessment */}
              <div>
                <h3 className="font-semibold mb-2">Preliminary Assessment</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {diagnosis.ai_diagnosis}
                </p>
              </div>

              {/* Recommendations */}
              <div>
                <h3 className="font-semibold mb-2">Recommendations</h3>
                <ul className="space-y-2">
                  {diagnosis.recommendations.map((rec, index) => (
                    <li key={index} className="text-sm flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Confidence Score */}
              {diagnosis.confidence_score && (
                <div>
                  <h3 className="font-semibold mb-2">Assessment Confidence</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${diagnosis.confidence_score * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">
                      {Math.round(diagnosis.confidence_score * 100)}%
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Recommended Doctors */}
        {doctors.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Recommended Healthcare Providers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {doctors.map((doctor) => (
                  <div key={doctor.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold">{doctor.name}</h3>
                        <p className="text-sm text-muted-foreground">{doctor.specialization}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">₹{doctor.consultation_fees}</p>
                        <p className="text-sm text-muted-foreground">Consultation Fee</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{doctor.clinic_name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{doctor.phone}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="text-sm">
                        ⭐ {doctor.rating}/5.0 ({doctor.total_reviews} reviews)
                      </div>
                      <Button size="sm" className="bg-gradient-healthcare">
                        <Calendar className="h-4 w-4 mr-2" />
                        Book Appointment
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Disclaimer */}
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-yellow-800 mb-2">Important Disclaimer</h3>
            <p className="text-sm text-yellow-700 leading-relaxed">
              This assessment is for informational purposes only and does not constitute medical advice. 
              Always consult with qualified healthcare providers for proper diagnosis and treatment. 
              In case of emergency symptoms, contact emergency services immediately (108/102).
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Report;