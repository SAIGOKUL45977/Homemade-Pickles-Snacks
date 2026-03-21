import React, { createContext, useContext, useEffect, useState } from 'react';
import { AuthSession, User } from '../lib/models';

type LocalAuthUser = User & {
  password: string;
};

type AuthContextType = {
  session: AuthSession | null;
  user: User | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: string | null }>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  updateProfile: (profile: Partial<User>) => Promise<{ error: string | null }>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LOCAL_USERS_KEY = 'homemade-auth-users';
const LOCAL_SESSION_KEY = 'homemade-auth-session';

function readLocalUsers(): LocalAuthUser[] {
  try {
    const raw = localStorage.getItem(LOCAL_USERS_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as LocalAuthUser[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalUsers(users: LocalAuthUser[]) {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

function writeLocalSession(userId: string) {
  localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify({ userId }));
}

function clearLocalSession() {
  localStorage.removeItem(LOCAL_SESSION_KEY);
}

function toPublicUser(user: LocalAuthUser): User {
  const { password, ...publicUser } = user;
  void password;
  return publicUser;
}

function createLocalSession(user: LocalAuthUser): AuthSession {
  return {
    user: {
      id: user.id,
      email: user.email,
      user_metadata: {
        full_name: user.full_name,
      },
    },
  };
}

function readLocalSessionUser(): LocalAuthUser | null {
  try {
    const raw = localStorage.getItem(LOCAL_SESSION_KEY);
    if (!raw) {
      return null;
    }

    const { userId } = JSON.parse(raw) as { userId?: string };
    if (!userId) {
      return null;
    }

    return readLocalUsers().find((user) => user.id === userId) ?? null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const localUser = readLocalSessionUser();

    if (localUser) {
      setSession(createLocalSession(localUser));
      setUser(toPublicUser(localUser));
    }

    setLoading(false);
  }, []);

  async function signUp(email: string, password: string, fullName: string) {
    const users = readLocalUsers();
    const existingUser = users.find(
      (localUser) => localUser.email.toLowerCase() === email.toLowerCase()
    );

    if (existingUser) {
      return { error: 'An account with this email already exists.' };
    }

    const newUser: LocalAuthUser = {
      id: crypto.randomUUID(),
      email,
      password,
      full_name: fullName,
      phone: null,
      address: null,
      city: 'Default City',
      pincode: null,
      created_at: new Date().toISOString(),
    };

    writeLocalUsers([...users, newUser]);
    return { error: null };
  }

  async function signIn(email: string, password: string) {
    const localUser = readLocalUsers().find(
      (candidate) =>
        candidate.email.toLowerCase() === email.toLowerCase() &&
        candidate.password === password
    );

    if (!localUser) {
      return { error: 'Invalid email or password.' };
    }

    writeLocalSession(localUser.id);
    setSession(createLocalSession(localUser));
    setUser(toPublicUser(localUser));
    return { error: null };
  }

  async function signOut() {
    clearLocalSession();
    setSession(null);
    setUser(null);
  }

  async function updateProfile(profile: Partial<User>) {
    try {
      if (!session?.user.id) {
        throw new Error('No user session');
      }

      const users = readLocalUsers();
      const nextUsers = users.map((existingUser) =>
        existingUser.id === session.user.id
          ? { ...existingUser, ...profile }
          : existingUser
      );

      writeLocalUsers(nextUsers);

      const updatedLocalUser = nextUsers.find(
        (existingUser) => existingUser.id === session.user.id
      );

      if (updatedLocalUser) {
        setUser(toPublicUser(updatedLocalUser));
        setSession(createLocalSession(updatedLocalUser));
      }

      return { error: null };
    } catch (error) {
      return { error: (error as Error).message };
    }
  }

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        loading,
        signUp,
        signIn,
        signOut,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
