-- Remove foreign key constraints that reference auth.users table
ALTER TABLE consultations DROP CONSTRAINT IF EXISTS consultations_user_id_fkey;
ALTER TABLE appointments DROP CONSTRAINT IF EXISTS appointments_user_id_fkey;
ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_user_id_fkey;

-- Also drop the triggers that depend on auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;