'use client';
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { User } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (role: 'teacher' | 'student') => void;
  logout: () => void;
  setUserRole: (role: 'teacher' | 'student') => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const mockUser: User = {
  id: 'mock-user-id',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  photoURL: '🧑‍🏫', // using an emoji as a placeholder
  role: 'teacher',
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Simulate checking for a logged-in user
    const session = sessionStorage.getItem('user-session');
    if (session) {
      setUser(JSON.parse(session));
    }
    setLoading(false);
  }, []);

  const login = (role: 'teacher' | 'student') => {
    setLoading(true);
    const loggedInUser = { ...mockUser, role };
    setUser(loggedInUser);
    sessionStorage.setItem('user-session', JSON.stringify(loggedInUser));

    // Simulate async operation and redirect
    setTimeout(() => {
      setLoading(false);
      if (role === 'teacher') {
        router.push('/teacher/dashboard');
      } else {
        router.push('/join');
      }
    }, 1000);
  };

  const setUserRole = (role: 'teacher' | 'student') => {
    if (!user) return;
    const updatedUser = { ...user, role };
    setUser(updatedUser);
    sessionStorage.setItem('user-session', JSON.stringify(updatedUser));
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('user-session');
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, setUserRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
