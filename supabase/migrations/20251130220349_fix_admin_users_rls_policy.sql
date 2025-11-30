/*
  # Fix Admin Users RLS Policy

  1. Changes
    - Drop existing recursive RLS policies on admin_users
    - Create new policies that don't cause infinite recursion
    - Allow authenticated users to check if they are admins without recursion
    
  2. Security
    - Any authenticated user can check if they themselves are an admin
    - This prevents infinite recursion while maintaining security
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Admin users can read admin list" ON admin_users;

-- Create new policy that allows users to check if they are an admin
-- without causing infinite recursion
CREATE POLICY "Users can check their own admin status"
  ON admin_users
  FOR SELECT
  TO authenticated
  USING (id = auth.uid());
