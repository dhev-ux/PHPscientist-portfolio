import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Configure Supabase client with session cookie persistence
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,         // Persist session across browser tabs/restarts
    autoRefreshToken: true,       // Auto-refresh the session token
    detectSessionInUrl: true,     // Detect session from URL (for OAuth redirects)
    storage: {
      // Use localStorage for session persistence (acts like cookies)
      getItem: (key) => {
        try {
          const value = localStorage.getItem(key);
          return value;
        } catch {
          return null;
        }
      },
      setItem: (key, value) => {
        try {
          localStorage.setItem(key, value);
        } catch {
          // Storage full or disabled - session won't persist
        }
      },
      removeItem: (key) => {
        try {
          localStorage.removeItem(key);
        } catch {
          // Storage unavailable
        }
      },
    },
  },
});

export const TABLES = {
  APPOINTMENTS: 'appointments',
  CAREER_MILESTONES: 'career_milestones',
  FAMILY_ENDORSEMENTS: 'family_endorsements',
};

// Helper: Check if user has an active session (useful for protected routes)
export async function getSession() {
  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) throw error;
    return session;
  } catch (err) {
    console.error('Session check failed:', err.message);
    return null;
  }
}

// Helper: Clear all auth data (logout cleanup)
export async function clearSession() {
  try {
    localStorage.removeItem('supabase.auth.token');
    localStorage.removeItem('sb-' + supabaseUrl?.split('//')[1]?.split('.')[0] + '-auth-token');
    await supabase.auth.signOut();
  } catch (err) {
    console.error('Session cleanup failed:', err.message);
  }
}