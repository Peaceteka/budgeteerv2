// This file contains type definitions for @supabase/supabase-js
declare module '@supabase/supabase-js' {
  export interface Session {
    user: User | null;
    access_token: string | null;
    token_type: string | null;
    expires_in?: number;
    expires_at?: number;
    refresh_token: string;
  }

  export interface User {
    id: string;
    email?: string;
    user_metadata?: {
      [key: string]: any;
    };
    app_metadata?: {
      [key: string]: any;
    };
  }

  export interface AuthChangeEvent {
    event: 'SIGNED_IN' | 'SIGNED_OUT' | 'USER_UPDATED' | 'USER_DELETED' | 'PASSWORD_RECOVERY' | 'TOKEN_REFRESHED';
    session: Session | null;
  }

  export interface AuthResponse {
    data: {
      user: User | null;
      session: Session | null;
    };
    error: Error | null;
  }

  export interface AuthError extends Error {
    message: string;
    status?: number;
  }

  export interface SupabaseAuthClient {
    signInWithPassword(credentials: { email: string; password: string }): Promise<AuthResponse>;
    signUp(credentials: { email: string; password: string; options?: { data?: any } }): Promise<AuthResponse>;
    signOut(): Promise<{ error: AuthError | null }>;
    onAuthStateChange(callback: (event: AuthChangeEvent, session: Session | null) => void): { data: { subscription: { unsubscribe: () => void } } };
    getSession(): Promise<{ data: { session: Session | null } }>;
  }

  export function createClient(supabaseUrl: string, supabaseKey: string): {
    auth: SupabaseAuthClient;
  };
}
