-- Create user profiles table for additional user data
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  preferred_language TEXT DEFAULT 'en',
  location_pincode TEXT,
  location_city TEXT,
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  medical_conditions TEXT[],
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create consultations table for chat sessions
CREATE TABLE public.consultations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'emergency', 'cancelled')),
  language_used TEXT DEFAULT 'en',
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  completed_at TIMESTAMP WITH TIME ZONE,
  session_summary TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create chat messages table
CREATE TABLE public.chat_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  consultation_id UUID NOT NULL REFERENCES public.consultations(id) ON DELETE CASCADE,
  sender_type TEXT NOT NULL CHECK (sender_type IN ('user', 'ai')),
  message_text TEXT,
  audio_url TEXT,
  message_type TEXT DEFAULT 'text' CHECK (message_type IN ('text', 'audio', 'quick_reply')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create diagnoses table for AI-generated reports
CREATE TABLE public.diagnoses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  consultation_id UUID NOT NULL REFERENCES public.consultations(id) ON DELETE CASCADE,
  symptoms TEXT[] NOT NULL,
  ai_diagnosis TEXT NOT NULL,
  urgency_level TEXT NOT NULL CHECK (urgency_level IN ('low', 'medium', 'high', 'emergency')),
  recommendations TEXT[] NOT NULL,
  confidence_score DECIMAL(3,2),
  report_pdf_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create doctors table
CREATE TABLE public.doctors (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  specialization TEXT NOT NULL,
  qualifications TEXT[],
  clinic_name TEXT,
  clinic_address TEXT,
  location_pincode TEXT,
  location_city TEXT,
  phone TEXT,
  email TEXT,
  consultation_fees DECIMAL(10,2),
  availability_days TEXT[],
  availability_hours JSONB,
  rating DECIMAL(2,1) DEFAULT 0.0,
  total_reviews INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create appointments table
CREATE TABLE public.appointments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  doctor_id UUID NOT NULL REFERENCES public.doctors(id) ON DELETE CASCADE,
  consultation_id UUID REFERENCES public.consultations(id) ON DELETE SET NULL,
  appointment_date TIMESTAMP WITH TIME ZONE NOT NULL,
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'confirmed', 'completed', 'cancelled', 'no_show')),
  booking_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create red flags table for emergency detection
CREATE TABLE public.red_flags (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  consultation_id UUID NOT NULL REFERENCES public.consultations(id) ON DELETE CASCADE,
  flag_type TEXT NOT NULL CHECK (flag_type IN ('chest_pain', 'breathing_difficulty', 'severe_bleeding', 'unconsciousness', 'suicide_risk', 'stroke_symptoms')),
  detected_symptoms TEXT[] NOT NULL,
  emergency_actions_taken TEXT[],
  emergency_contacts_notified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consultations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diagnoses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.red_flags ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for profiles
CREATE POLICY "Users can view their own profile" ON public.profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);

-- Create RLS policies for consultations
CREATE POLICY "Users can view their own consultations" ON public.consultations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own consultations" ON public.consultations FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own consultations" ON public.consultations FOR UPDATE USING (auth.uid() = user_id);

-- Create RLS policies for chat messages
CREATE POLICY "Users can view messages from their consultations" ON public.chat_messages FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.consultations WHERE consultations.id = chat_messages.consultation_id AND consultations.user_id = auth.uid())
);
CREATE POLICY "Users can create messages in their consultations" ON public.chat_messages FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.consultations WHERE consultations.id = chat_messages.consultation_id AND consultations.user_id = auth.uid())
);

-- Create RLS policies for diagnoses
CREATE POLICY "Users can view their own diagnoses" ON public.diagnoses FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.consultations WHERE consultations.id = diagnoses.consultation_id AND consultations.user_id = auth.uid())
);
CREATE POLICY "System can create diagnoses" ON public.diagnoses FOR INSERT WITH CHECK (true);
CREATE POLICY "System can update diagnoses" ON public.diagnoses FOR UPDATE WITH CHECK (true);

-- Create RLS policies for doctors (public read access)
CREATE POLICY "Anyone can view active doctors" ON public.doctors FOR SELECT USING (is_active = true);

-- Create RLS policies for appointments
CREATE POLICY "Users can view their own appointments" ON public.appointments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own appointments" ON public.appointments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own appointments" ON public.appointments FOR UPDATE USING (auth.uid() = user_id);

-- Create RLS policies for red flags
CREATE POLICY "Users can view red flags from their consultations" ON public.red_flags FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.consultations WHERE consultations.id = red_flags.consultation_id AND consultations.user_id = auth.uid())
);
CREATE POLICY "System can create red flags" ON public.red_flags FOR INSERT WITH CHECK (true);

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public) VALUES ('reports', 'reports', false);
INSERT INTO storage.buckets (id, name, public) VALUES ('voice-messages', 'voice-messages', false);
INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true);

-- Create storage policies for reports
CREATE POLICY "Users can view their own reports" ON storage.objects FOR SELECT USING (
  bucket_id = 'reports' AND auth.uid()::text = (storage.foldername(name))[1]
);
CREATE POLICY "System can upload reports" ON storage.objects FOR INSERT WITH CHECK (
  bucket_id = 'reports'
);

-- Create storage policies for voice messages
CREATE POLICY "Users can view voice messages from their consultations" ON storage.objects FOR SELECT USING (
  bucket_id = 'voice-messages' AND auth.uid()::text = (storage.foldername(name))[1]
);
CREATE POLICY "Users can upload voice messages" ON storage.objects FOR INSERT WITH CHECK (
  bucket_id = 'voice-messages' AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Create storage policies for avatars
CREATE POLICY "Avatar images are publicly accessible" ON storage.objects FOR SELECT USING (bucket_id = 'avatars');
CREATE POLICY "Users can upload their own avatar" ON storage.objects FOR INSERT WITH CHECK (
  bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]
);
CREATE POLICY "Users can update their own avatar" ON storage.objects FOR UPDATE USING (
  bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_consultations_updated_at BEFORE UPDATE ON public.consultations FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_diagnoses_updated_at BEFORE UPDATE ON public.diagnoses FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_doctors_updated_at BEFORE UPDATE ON public.doctors FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON public.appointments FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Function to handle new user profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name)
  VALUES (NEW.id, NEW.raw_user_meta_data ->> 'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Trigger to create profile when user signs up
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Insert sample doctors data
INSERT INTO public.doctors (name, specialization, qualifications, clinic_name, clinic_address, location_pincode, location_city, phone, consultation_fees, availability_days, availability_hours) VALUES
('Dr. Rajesh Kumar', 'General Medicine', ARRAY['MBBS', 'MD Internal Medicine'], 'Kumar Clinic', '123 Main Street, Sector 15', '110001', 'Delhi', '+91-9876543210', 500.00, ARRAY['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], '{"morning": "09:00-12:00", "evening": "17:00-20:00"}'),
('Dr. Priya Sharma', 'Pediatrics', ARRAY['MBBS', 'MD Pediatrics'], 'Child Care Center', '456 Park Avenue, Koramangala', '560034', 'Bangalore', '+91-9876543211', 600.00, ARRAY['Monday', 'Tuesday', 'Thursday', 'Friday', 'Saturday'], '{"morning": "10:00-13:00", "evening": "16:00-19:00"}'),
('Dr. Amit Patel', 'Cardiology', ARRAY['MBBS', 'MD', 'DM Cardiology'], 'Heart Care Hospital', '789 Medical Complex, Banjara Hills', '500034', 'Hyderabad', '+91-9876543212', 1000.00, ARRAY['Monday', 'Wednesday', 'Friday'], '{"morning": "09:00-12:00", "evening": "18:00-20:00"}'),
('Dr. Sunita Reddy', 'Dermatology', ARRAY['MBBS', 'MD Dermatology'], 'Skin Specialist Clinic', '321 Beauty Plaza, Anna Nagar', '600040', 'Chennai', '+91-9876543213', 700.00, ARRAY['Tuesday', 'Thursday', 'Saturday'], '{"morning": "10:00-13:00", "evening": "17:00-19:00"}'),
('Dr. Vikram Singh', 'Orthopedics', ARRAY['MBBS', 'MS Orthopedics'], 'Bone & Joint Clinic', '654 Health Street, Civil Lines', '462001', 'Bhopal', '+91-9876543214', 800.00, ARRAY['Monday', 'Tuesday', 'Wednesday', 'Friday'], '{"morning": "08:00-12:00", "evening": "16:00-19:00"}');