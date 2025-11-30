/*
  # Add unique constraint to carts table
  
  1. Changes
    - Add unique constraint on customer_profile_id to ensure one cart per user
    - Add unique constraint on session_id to ensure one cart per session
    
  2. Security
    - No changes to RLS policies
*/

-- Add unique constraint for authenticated users (one cart per user)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint 
    WHERE conname = 'carts_customer_profile_id_key'
  ) THEN
    ALTER TABLE carts ADD CONSTRAINT carts_customer_profile_id_key 
    UNIQUE (customer_profile_id);
  END IF;
END $$;

-- Add unique constraint for anonymous users (one cart per session)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint 
    WHERE conname = 'carts_session_id_key'
  ) THEN
    ALTER TABLE carts ADD CONSTRAINT carts_session_id_key 
    UNIQUE (session_id);
  END IF;
END $$;