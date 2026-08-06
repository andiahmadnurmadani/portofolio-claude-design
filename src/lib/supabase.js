import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL || 'https://supabase.kroombox.com';
const key = import.meta.env.VITE_SUPABASE_KEY || 'sb_publishable_i5sukpfN7uBl29lyu_MUAE_tGbnRf6_';

export const supabase = createClient(url, key);
