-- ================================
-- CREATE STORAGE BUCKET FOR PROJECT IMAGES
-- ================================

-- 1. Create the storage bucket
INSERT INTO storage.buckets (id, name, public) 
VALUES ('project-uploads', 'project-uploads', true)
ON CONFLICT (id) DO NOTHING;

-- 2. Set up storage policies for public viewing
CREATE POLICY "Public can view project images" ON storage.objects
  FOR SELECT USING (bucket_id = 'project-uploads');

-- 3. Allow admin to upload images
CREATE POLICY "Admin can upload project images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'project-uploads' 
    AND auth.jwt() ->> 'email' = 'harshrajthakor31@gmail.com'
  );

-- 4. Allow admin to update images
CREATE POLICY "Admin can update project images" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'project-uploads' 
    AND auth.jwt() ->> 'email' = 'harshrajthakor31@gmail.com'
  );

-- 5. Allow admin to delete images
CREATE POLICY "Admin can delete project images" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'project-uploads' 
    AND auth.jwt() ->> 'email' = 'harshrajthakor31@gmail.com'
  );

-- 6. Verify the bucket was created
SELECT * FROM storage.buckets WHERE name = 'project-uploads';