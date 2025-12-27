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
import { doc, getDoc, setDoc } from 'firebase/firestore';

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
  const { auth, firestore } = useFirebase();

  const handleUser = async (firebaseUser: FirebaseUser | null, role?: 'teacher' | 'student') => {
    if (firebaseUser && firestore) {
      const userRef = doc(firestore, 'users', firebaseUser.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const appUser = userSnap.data() as User;
        setUser(appUser);
        if (appUser.role === 'teacher') {
          router.push('/teacher/dashboard');
        } else {
          router.push('/join');
        }
      } else if (role) {
        const newUser: User = {
          id: firebaseUser.uid,
          name: firebaseUser.displayName || 'Anonymous',
          email: firebaseUser.email || 'no-email@example.com',
          photoURL: firebaseUser.photoURL || '🤔',
          role: role,
        };
        await setDoc(userRef, newUser);
        setUser(newUser);
        router.push('/role-select');
      } else {
        const newUser: User = {
            id: firebaseUser.uid,
            name: firebaseUser.displayName || 'Anonymous',
            email: firebaseUser.email || 'no-email@example.com',
            photoURL: firebaseUser.photoURL || '🤔',
            role: 'student', // default
          };
          // This is a new user without a role specified at login, send to role selection
          await setDoc(userRef, {...newUser, role: 'student'}, {merge: true});
          setUser(newUser);
          router.push('/role-select');
      }
    } else {
      setUser(null);
    }
    setLoading(false);
  };
  
  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    };

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        handleUser(firebaseUser);
    });

    return () => unsubscribe();
  }, [auth, firestore, router]);


  const login = async (role: 'teacher' | 'student') => {
    if (!auth) return;
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      await handleUser(result.user, role);
    } catch (error) {
      console.error("Authentication failed:", error);
      setLoading(false);
    }
  };

  const setUserRole = async (role: 'teacher' | 'student') => {
    if (!user || !firestore) return;

    const userRef = doc(firestore, 'users', user.id);
    await setDoc(userRef, { role }, { merge: true });

    setUser(prevUser => {
        if (!prevUser) return null;
        const updatedUser = { ...prevUser, role };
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
