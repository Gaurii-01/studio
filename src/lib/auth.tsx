'use client';
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { User } from '@/lib/types';
import {
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  User as FirebaseUser
} from 'firebase/auth';
import { useFirebase } from '@/firebase';

// This is a mock authentication context. In a real application,
// this would be replaced with Firebase Authentication.
const mockUsers: { [key: string]: User } = {
  teacher: { 
    id: '1', 
    name: 'Ada Lovelace', 
    email: 'ada@example.com', 
    photoURL: '👩‍🏫', 
    role: 'teacher' 
  },
  student: { 
    id: '2', 
    name: 'Charles Babbage', 
    email: 'charles@example.com', 
    photoURL: '🧑‍🎓', 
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
  const { auth } = useFirebase();

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    };

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        // For now, we'll keep the simple mock user structure.
        // In a real app, you'd fetch user role from Firestore here.
        const mockRole = sessionStorage.getItem('mockRole') as 'teacher' | 'student' || 'student';
        const appUser: User = {
          id: firebaseUser.uid,
          name: firebaseUser.displayName || 'Anonymous',
          email: firebaseUser.email || 'no-email@example.com',
          photoURL: firebaseUser.photoURL || '🤔',
          role: mockRole,
        };
        setUser(appUser);
        sessionStorage.setItem('user', JSON.stringify(appUser));
      } else {
        setUser(null);
        sessionStorage.removeItem('user');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  const login = async (role: 'teacher' | 'student') => {
    if (!auth) return;
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      // Store the intended role to be picked up by onAuthStateChanged
      sessionStorage.setItem('mockRole', role);
      // The onAuthStateChanged listener will handle routing and user state updates.
    } catch (error) {
      console.error("Authentication failed:", error);
    }
  };

  const setUserRole = (role: 'teacher' | 'student') => {
    setUser(prevUser => {
        if (!prevUser) return null;
        const updatedUser = { ...prevUser, role };
        sessionStorage.setItem('user', JSON.stringify(updatedUser));
        sessionStorage.setItem('mockRole', role); // also update our mock role storage
        return updatedUser;
      });
  }

  const logout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error("Sign out failed:", error);
    }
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
