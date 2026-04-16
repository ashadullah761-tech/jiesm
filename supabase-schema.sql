-- Supabase Schema for JIESM Enquiry Form
CREATE TABLE IF NOT EXISTS enquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  interested_course TEXT,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Optional: Enable RLS but allow public insert for enquiries (user can adjust later)
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public insert for enquiries" ON enquiries
  FOR INSERT WITH CHECK (true);

COMMENT ON TABLE enquiries IS 'Enquiries from JIESM website - Owner Rais Ahmed';
