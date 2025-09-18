# 🗄️ SUPABASE DATABASE SETUP GUIDE

## Step 1: Access Supabase Dashboard

1. Go to [supabase.com](https://supabase.com) and sign in
2. Open your project: `twcsxqcxcwgvevwtzmah`
3. Navigate to **SQL Editor** in the left sidebar

## Step 2: Run Database Setup

1. In SQL Editor, click **"New query"**
2. Copy the entire content from `supabase-setup.sql` file
3. Paste it into the SQL editor
4. Click **"Run"** to execute

## Step 3: Verify Setup

### Check Tables Created:
1. Go to **Table Editor** in left sidebar
2. You should see:
   - ✅ `projects` table
   - ✅ `work_logs` table

### Check Storage Bucket:
1. Go to **Storage** in left sidebar  
2. You should see:
   - ✅ `project-uploads` bucket

## Step 4: Test Your Setup

### Option A: Add Test Data via SQL
Run this in SQL Editor:
```sql
-- Test inserting a project
INSERT INTO projects (
  title, slug, description, tech_stack, status, progress
) VALUES (
  'Test Project', 'test-project', 'This is a test project', 
  ARRAY['React', 'TypeScript'], 'ongoing', 50
);
```

### Option B: Test via Your Admin Panel
1. Start your dev server: `npm run dev`
2. Go to `http://localhost:3000/admin/projects`
3. Try adding a new project
4. Check if it appears in Supabase Table Editor

## Step 5: Troubleshooting

### If you get permission errors:
1. Check your email in RLS policies matches: `harshrajthakor31@gmail.com`
2. Make sure you're signed in to your app with that email

### If tables don't appear:
1. Refresh Supabase dashboard
2. Check SQL Editor for any error messages
3. Ensure all SQL commands executed successfully

## ✅ Success Indicators:
- [ ] Tables visible in Table Editor
- [ ] Storage bucket created
- [ ] Can add/view projects via admin panel
- [ ] RLS policies working (public can view, only you can edit)

---
**Next Step:** Once database is set up, we'll add the contact form! 📧