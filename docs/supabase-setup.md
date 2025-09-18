# Supabase Database Setup

## Required Tables

### 1. Projects Table
```sql
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  tech_stack TEXT[], -- Array of technologies
  status VARCHAR(20) CHECK (status IN ('future', 'ongoing', 'completed')),
  progress INTEGER CHECK (progress >= 0 AND progress <= 100),
  demo_url TEXT,
  github_url TEXT,
  images TEXT[], -- Array of image URLs
  problem TEXT,
  solution TEXT,
  features TEXT[],
  challenges TEXT[],
  outcomes TEXT[],
  timeline JSONB, -- Array of timeline objects
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Policy for public read access
CREATE POLICY "Public can view projects" ON projects
  FOR SELECT USING (true);

-- Policy for admin write access (adjust email as needed)
CREATE POLICY "Admin can manage projects" ON projects
  FOR ALL USING (auth.jwt() ->> 'email' = 'harshrajthakor31@gmail.com');
```

### 2. Work Logs Table
```sql
CREATE TABLE work_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  hours DECIMAL(3,1) NOT NULL,
  description TEXT,
  tasks_completed TEXT[],
  challenges_faced TEXT,
  next_steps TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE work_logs ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Public can view work logs" ON work_logs
  FOR SELECT USING (true);

CREATE POLICY "Admin can manage work logs" ON work_logs
  FOR ALL USING (auth.jwt() ->> 'email' = 'harshrajthakor31@gmail.com');
```

### 3. File Uploads Bucket
1. Go to Supabase Storage
2. Create a bucket named `project-uploads`
3. Set public access for image viewing
4. Configure upload policies for admins only