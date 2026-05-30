import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  'https://yowhigeaycnkvcqsuhxu.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlvd2hpZ2VheWNua3ZjcXN1aHh1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAwNjQzODgsImV4cCI6MjA5NTY0MDM4OH0.dknB8a8Pa4Zuw_GierA1ndca75bKBJT3XTGnr1ns2qM'
)
