-- First, let's add a storage bucket for challenge images
INSERT INTO storage.buckets (id, name, public) VALUES ('challenge-images', 'challenge-images', true);

-- Create storage policies for the bucket
CREATE POLICY "Anyone can view challenge images" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'challenge-images');

CREATE POLICY "Anyone can upload challenge images" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'challenge-images');

CREATE POLICY "Anyone can update challenge images" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'challenge-images');

-- Add device fingerprinting function to prevent multiple votes from same device
CREATE OR REPLACE FUNCTION public.has_device_voted(challenge_uuid uuid, device_fingerprint text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.votes 
    WHERE challenge_id = challenge_uuid AND voter_fingerprint = device_fingerprint
  );
END;
$$;

-- Add function to get challenge vote counts
CREATE OR REPLACE FUNCTION public.get_challenge_votes(challenge_uuid uuid)
RETURNS TABLE(challenger_votes integer, challenged_votes integer, total_votes integer)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    COALESCE(SUM(CASE WHEN candidate = 'challenger' THEN 1 ELSE 0 END)::INTEGER, 0) as challenger_votes,
    COALESCE(SUM(CASE WHEN candidate = 'challenged' THEN 1 ELSE 0 END)::INTEGER, 0) as challenged_votes,
    COUNT(*)::INTEGER as total_votes
  FROM public.votes 
  WHERE challenge_id = challenge_uuid;
END;
$$;