'use client';
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { User } from '@/lib/types';
import {
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  User as FirebaseUser
} from 'firebase/auth';
import { useAuth as useFirebaseAuth, useFirestore } from '@/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (role: 'teacher' | 'student') => Promise<void>;
  logout: () => void;
  setUserRole: (role: 'teacher' | 'student') => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const auth = useFirebaseAuth();
  const firestore = useFirestore();

  const handleUser = async (firebaseUser: FirebaseUser | null) => {
    if (firebaseUser && firestore) {
      const userRef = doc(firestore, 'users', firebaseUser.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const appUser = userSnap.data() as User;
        setUser(appUser);
        // Redirect based on role, but avoid redirect loops
        const currentPath = window.location.pathname;
        if (appUser.role === 'teacher' && !currentPath.startsWith('/teacher')) {
          router.push('/teacher/dashboard');
        } else if (appUser.role === 'student' && !currentPath.startsWith('/join') && !currentPath.startsWith('/room')) {
          router.push('/join');
        }
      } else {
         // This can happen if the user record isn't created yet or was deleted.
         // We will handle new user creation in the login function.
         // If a user is logged in via Firebase but has no record, we can treat them as logged out for app purposes.
         setUser(null);
      }
    } else {
      setUser(null);
    }
    setLoading(false);
  };
  
  useEffect(() => {
    if (!auth) {
      setLoading(true);
      return;
    };

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        handleUser(firebaseUser);
    });

    return () => unsubscribe();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth, firestore]);


  const login = async (role: 'teacher' | 'student') => {
    if (!auth || !firestore) {
        console.error("Authentication not initialized.");
        setLoading(false);
        return;
    }
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const firebaseUser = result.user;

      const userRef = doc(firestore, 'users', firebaseUser.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
         // User exists, handle them. The onAuthStateChanged listener will do this.
         console.log("Existing user signed in.");
      } else {
        // This is a new user, create their record
        const newUser: User = {
          id: firebaseUser.uid,
          name: firebaseUser.displayName || 'Anonymous',
          email: firebaseUser.email || 'no-email@example.com',
          photoURL: firebaseUser.photoURL || '🤔',
          role: role,
          createdAt: new Date(),
        };
        await setDoc(userRef, newUser);
        setUser(newUser);
        
        // After creating the user, redirect them.
        if (newUser.role === 'teacher') {
          router.push('/teacher/dashboard');
        } else {
          router.push('/join');
        }
      }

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
