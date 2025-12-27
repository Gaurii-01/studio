'use client';
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { User } from '@/lib/types';
import { PlaceHolderImages } from './placeholder-images';

// This is a mock authentication context. In a real application,
// this would be replaced with Firebase Authentication.

const mockUsers: { [key: string]: User } = {
  teacher: { 
    id: '1', 
    name: 'Ada Lovelace', 
    email: 'ada@example.com', 
    photoURL: PlaceHolderImages.find(img => img.id === 'avatar1')?.imageUrl || '', 
    role: 'teacher' 
  },
  student: { 
    id: '2', 
    name: 'Charles Babbage', 
    email: 'charles@example.com', 
    photoURL: PlaceHolderImages.find(img => img.id === 'avatar2')?.imageUrl || '', 
    role: 'student' 
  },
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (role: 'teacher' | 'student') => void;
  logout: () => void;
  setUserRole: (role: 'teacher' | 'student') => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Simulate checking for a logged-in user
    const storedUser = sessionStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);
  
  const login = (role: 'teacher' | 'student') => {
    const userToLogin = { ...mockUsers[role] }; // In a real app, this would come from Firebase Auth
    if (!userToLogin.role) {
      sessionStorage.setItem('pendingUser', JSON.stringify(userToLogin));
      router.push('/role-select');
    } else {
      setUser(userToLogin);
      sessionStorage.setItem('user', JSON.stringify(userToLogin));
      if (userToLogin.role === 'teacher') {
        router.push('/teacher/dashboard');
      } else {
        router.push('/join'); // Students are directed to join a quiz
      }
    }
  };

  const setUserRole = (role: 'teacher' | 'student') => {
    setUser(prevUser => {
      if (!prevUser) { // handles case where user logs in for first time
          const pendingUserStr = sessionStorage.getItem('pendingUser');
          const pendingUser = pendingUserStr ? JSON.parse(pendingUserStr) : {
            id: 'temp-id',
            name: 'New User',
            email: 'new@user.com',
            photoURL: PlaceHolderImages.find(p => p.id === 'avatar3')?.imageUrl || ''
          };
          const newUser = { ...pendingUser, role };
          sessionStorage.setItem('user', JSON.stringify(newUser));
          sessionStorage.removeItem('pendingUser');
          return newUser;
      }
      const updatedUser = { ...prevUser, role };
      sessionStorage.setItem('user', JSON.stringify(updatedUser));
      return updatedUser;
    });
  }

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('pendingUser');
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
