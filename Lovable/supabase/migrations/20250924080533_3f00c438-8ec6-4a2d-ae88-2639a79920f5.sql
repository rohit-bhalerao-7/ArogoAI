-- Remove user-specific RLS policies and make tables public for prototype
-- Update consultations table to remove user_id requirement
ALTER TABLE consultations ALTER COLUMN user_id DROP NOT NULL;
ALTER TABLE consultations ALTER COLUMN user_id SET DEFAULT gen_random_uuid();

-- Update appointments table to remove user_id requirement  
ALTER TABLE appointments ALTER COLUMN user_id DROP NOT NULL;
ALTER TABLE appointments ALTER COLUMN user_id SET DEFAULT gen_random_uuid();

-- Update profiles table to remove user_id requirement
ALTER TABLE profiles ALTER COLUMN user_id DROP NOT NULL;
ALTER TABLE profiles ALTER COLUMN user_id SET DEFAULT gen_random_uuid();

-- Drop existing RLS policies for consultations
DROP POLICY IF EXISTS "Users can create their own consultations" ON consultations;
DROP POLICY IF EXISTS "Users can view their own consultations" ON consultations;
DROP POLICY IF EXISTS "Users can update their own consultations" ON consultations;

-- Create public access policies for consultations
CREATE POLICY "Anyone can create consultations" 
ON consultations FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can view consultations" 
ON consultations FOR SELECT 
USING (true);

CREATE POLICY "Anyone can update consultations" 
ON consultations FOR UPDATE 
USING (true);

-- Drop existing RLS policies for chat_messages
DROP POLICY IF EXISTS "Users can create messages in their consultations" ON chat_messages;
DROP POLICY IF EXISTS "Users can view messages from their consultations" ON chat_messages;

-- Create public access policies for chat_messages
CREATE POLICY "Anyone can create chat messages" 
ON chat_messages FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can view chat messages" 
ON chat_messages FOR SELECT 
USING (true);

-- Drop existing RLS policies for appointments
DROP POLICY IF EXISTS "Users can create their own appointments" ON appointments;
DROP POLICY IF EXISTS "Users can view their own appointments" ON appointments;
DROP POLICY IF EXISTS "Users can update their own appointments" ON appointments;

-- Create public access policies for appointments
CREATE POLICY "Anyone can create appointments" 
ON appointments FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can view appointments" 
ON appointments FOR SELECT 
USING (true);

CREATE POLICY "Anyone can update appointments" 
ON appointments FOR UPDATE 
USING (true);

-- Drop existing RLS policies for profiles
DROP POLICY IF EXISTS "Users can create their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can view their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;

-- Create public access policies for profiles
CREATE POLICY "Anyone can create profiles" 
ON profiles FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can view profiles" 
ON profiles FOR SELECT 
USING (true);

CREATE POLICY "Anyone can update profiles" 
ON profiles FOR UPDATE 
USING (true);