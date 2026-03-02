import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Session, User as SupabaseUser } from '@supabase/supabase-js';
import {
  AppLanguage,
  User,
  languageToLocaleCode,
  localeCodeToLanguage,
  normalizeLanguage,
} from '@/shared';
import i18n from '../i18n';
import { apiGet, apiPut } from '../lib/api';
import { supabase } from '../lib/supabase';

interface AuthContextType {
  user: SupabaseUser | null;
  session: Session | null;
  profile: User | null;
  locale: AppLanguage;
  loading: boolean;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  setLocale: (language: AppLanguage) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function resolveCurrentLanguage(): AppLanguage {
  return normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<User | null>(null);
  const [locale, setLocaleState] = useState<AppLanguage>(resolveCurrentLanguage());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const syncProfile = async (nextSession: Session | null) => {
      if (!nextSession) {
        setProfile(null);
        return;
      }

      try {
        const nextProfile = await apiGet<User>('/auth/profile');
        setProfile(nextProfile);

        const profileLanguage = localeCodeToLanguage(nextProfile.locale);
        if (profileLanguage !== resolveCurrentLanguage()) {
          await i18n.changeLanguage(profileLanguage);
        }
        setLocaleState(profileLanguage);
      } catch (err) {
        console.error('Failed to sync web profile:', err);
      }
    };

    supabase.auth.getSession().then(async ({ data: { session: nextSession } }) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      await syncProfile(nextSession);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      await syncProfile(nextSession);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signInWithEmail = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const signUpWithEmail = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
  };

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/dashboard` },
    });
    if (error) throw error;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setProfile(null);
  };

  const setLocale = async (language: AppLanguage) => {
    await i18n.changeLanguage(language);
    setLocaleState(language);

    if (!session) return;

    try {
      const updatedProfile = await apiPut<User>('/auth/profile', {
        locale: languageToLocaleCode(language),
      });
      setProfile(updatedProfile);
    } catch (err) {
      console.error('Failed to persist locale preference:', err);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        locale,
        loading,
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        signOut,
        setLocale,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
