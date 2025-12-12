import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://dtoghziaavqyyocvjuae.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0b2doemlhYXZxeXlvY3ZqdWFlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQxOTI3NDYsImV4cCI6MjA3OTc2ODc0Nn0._7ciMcMBGf11EdvHppWT8BON9pYPgVZz0B13raQCCSk";


export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
