-- Fix the status constraint to allow 'active' status
ALTER TABLE public.challenges DROP CONSTRAINT IF EXISTS challenges_status_check;
ALTER TABLE public.challenges ADD CONSTRAINT challenges_status_check 
CHECK (status IN ('waiting', 'active', 'completed'));

-- Create sharing URLs table for vote links
CREATE TABLE IF NOT EXISTS public.challenge_share_urls (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  challenge_id UUID NOT NULL REFERENCES public.challenges(id) ON DELETE CASCADE,
  participant_type TEXT NOT NULL CHECK (participant_type IN ('challenger', 'challenged')),
  share_url TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on share URLs
ALTER TABLE public.challenge_share_urls ENABLE ROW LEVEL SECURITY;

-- Create policy for share URLs
CREATE POLICY "Anyone can view share URLs" 
ON public.challenge_share_urls 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can create share URLs" 
ON public.challenge_share_urls 
FOR INSERT 
WITH CHECK (true);