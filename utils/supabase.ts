import { createClient } from '@supabase/supabase-js';

// Expo inlines EXPO_PUBLIC_ variables into the app bundle at build time, so they are public.
// Only the publishable key belongs here, never a secret / service_role key or a password.
// They must be read with dot notation (process.env.NAME) or Expo will not inline them.
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;

// Missing configuration gives null instead of a crash; screens show a readable error.
export const supabase = url && key
  ? createClient(url, key, {
      // The app has no sign-in yet, so there is no session to store or refresh.
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    })
  : null;

export const missingConfigMessage =
  'Supabase is not configured. Copy .env.example to .env, fill in the project URL and publishable key, then restart Expo.';
