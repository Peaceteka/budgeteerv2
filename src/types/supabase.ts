import { User } from '@supabase/supabase-js';

export interface UserMetadata {
  full_name?: string;
  avatar_url?: string;
}

export interface SignUpOptions {
  data?: UserMetadata;
  emailRedirectTo?: string;
}

export interface AuthResponse {
  user: User | null;
  session: any | null;
  error: Error | null;
}
