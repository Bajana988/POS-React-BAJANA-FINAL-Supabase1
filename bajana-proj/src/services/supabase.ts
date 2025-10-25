import { createClient } from '@supabase/supabase-js'


const supabase_url = 'https://llnjwyuvatcrsjlbjygd.supabase.co';
const supabase_anon_key = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxsbmp3eXV2YXRjcnNqbGJqeWdkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3NDM0NjAsImV4cCI6MjA3NjMxOTQ2MH0.nDs4D5tE4GTgj_S88MYcMV_6z3QhfiTf4rsAyEjOb8I';

export const supabase = createClient(supabase_url, supabase_anon_key);