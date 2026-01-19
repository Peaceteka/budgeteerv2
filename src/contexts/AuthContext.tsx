import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session, AuthChangeEvent } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { SignUpOptions } from '../types/supabase';
import { AuthError, createAuthError } from '../lib/errors';

type AuthContextType = {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signUp: (email: string, password: string, name: string) => Promise<{ error: AuthError | null }>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get the current session
    const getInitialSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        setSession(session);
        setUser(session?.user ?? null);
      } catch (error) {
        console.error('Error getting session:', error);
      } finally {
        setLoading(false);
      }
    };

    getInitialSession();

    // Listen for changes on auth state (logged in, signed out, etc.)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event: AuthChangeEvent, session: Session | null) => {
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) {
        const message = error.message.includes('Email not confirmed')
          ? 'Please check your email and confirm your account before signing in.'
          : error.message;
        return { error: createAuthError({ ...error, message }) };
      }
      
      return { error: null };
    } catch (error) {
      console.error('Error signing in:', error);
      return { error: createAuthError(error) };
    }
  };

  const signUp = async (email: string, password: string, name: string) => {
    try {
      const options: SignUpOptions = {
        data: { full_name: name },
        emailRedirectTo: window.location.origin,
      };
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options,
      });

      if (error) {
        const message = error.message.includes('already registered')
          ? 'This email is already registered. Please sign in or reset your password.'
          : error.message;
        return { error: createAuthError({ ...error, message }) };
      }
      
      // If we get a session back, use it to sign in the user
      if (data.session) {
        setSession(data.session);
        setUser(data.session.user);
      } else if (data.user) {
        // If email confirmation is required, inform the user
        return {
          error: createAuthError({
            message: 'Check your email for the confirmation link to complete registration.',
            status: 200
          })
        };
      }
      
      return { error: null };
    } catch (error) {
      console.error('Error signing up:', error);
      return { error: createAuthError(error) };
    }
  };

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const value = {
    user,
    session,
    loading,
    signIn,
    signUp,
    signOut,
  };

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
