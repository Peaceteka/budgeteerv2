// Type definitions for @supabase/supabase-js
declare module '@supabase/supabase-js' {
  export interface User {
    id: string;
    email?: string;
    user_metadata?: {
      full_name?: string;
      [key: string]: any;
    };
    app_metadata?: {
      [key: string]: any;
    };
    created_at?: string;
    updated_at?: string;
  }

  export interface Session {
    access_token: string;
    refresh_token: string;
    user: User;
    expires_at?: number;
    expires_in?: number;
    token_type?: string;
  }

  export interface AuthError extends Error {
    message: string;
    status?: number;
    __isAuthError: boolean;
  }

  export interface AuthResponse {
    data: {
      user: User | null;
      session: Session | null;
    };
    error: AuthError | null;
  }

  export interface AuthChangeEvent {
    event: 'SIGNED_IN' | 'SIGNED_OUT' | 'USER_UPDATED' | 'PASSWORD_RECOVERY' | 'TOKEN_REFRESHED' | 'USER_DELETED';
    session: Session | null;
  }

  export interface SupabaseAuthClient {
    signUp(params: { email: string; password: string; options?: { data?: any; emailRedirectTo?: string } }): Promise<AuthResponse>;
    signInWithPassword(params: { email: string; password: string }): Promise<AuthResponse>;
    signOut(): Promise<{ error: AuthError | null }>;
    onAuthStateChange(callback: (event: AuthChangeEvent, session: Session | null) => void): { data: { subscription: { unsubscribe: () => void } } };
    getSession(): Promise<{ data: { session: Session | null }; error: AuthError | null }>;
  }

  export interface SupabaseClient {
    auth: SupabaseAuthClient;
    // Add other Supabase client methods as needed
  }

  export function createClient(supabaseUrl: string, supabaseKey: string, options?: any): SupabaseClient;
}
