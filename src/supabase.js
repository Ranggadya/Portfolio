// src/lib/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://svfzxuwzqlzozvbhynvx.supabase.co' ;
const supabaseAnonKey = 'sb_publishable_4HJtpE0XZopgwdCPamgYOw_C_5R9MCw'
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
