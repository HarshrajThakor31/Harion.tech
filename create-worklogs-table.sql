-- ================================
-- CREATE WORK_LOGS TABLE (if it doesn't exist)
-- ================================

-- Check if work_logs table exists
SELECT table_name 
FROM information_schema.tables 
WHERE table_name = 'work_logs';

-- If the above returns no results, create the table:
CREATE TABLE IF NOT EXISTS work_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  hours DECIMAL(3,1) NOT NULL CHECK (hours > 0),
  description TEXT,
  tasks_completed TEXT[],
  challenges_faced TEXT,
  next_steps TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE work_logs ENABLE ROW LEVEL SECURITY;

-- Add policies
CREATE POLICY "Public can view work logs" ON work_logs
  FOR SELECT USING (true);

CREATE POLICY "Admin can manage work logs" ON work_logs
  FOR ALL USING (auth.jwt() ->> 'email' = 'harshrajthakor31@gmail.com');