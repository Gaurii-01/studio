'use client';
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import type { User } from '@/lib/types';
import {
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  User as FirebaseUser
} from 'firebase/auth';
import { useAuth as useFirebaseAuth, useFirestore } from '@/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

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
  const pathname = usePathname();
  const auth = useFirebaseAuth();
  const firestore = useFirestore();

  useEffect(() => {
    if (!auth || !firestore) {
      setLoading(true);
      return;
    };

    const handleUser = async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        const userRef = doc(firestore, 'users', firebaseUser.uid);
        const userSnap = await getDoc(userRef);
  
        if (userSnap.exists()) {
          const appUser = userSnap.data() as User;
          setUser(appUser);
          // Redirect based on role if they land on a page they shouldn't be on
          if (appUser.role === 'teacher' && !pathname.startsWith('/teacher')) {
            router.push('/teacher/dashboard');
          } else if (appUser.role === 'student' && !pathname.startsWith('/join') && !pathname.startsWith('/room')) {
            router.push('/join');
          }
        } else {
           // This case is for a newly signed-in user whose document might not be created yet.
           // The `login` function will handle the document creation.
           // For an existing Firebase user without a doc, they are effectively logged out of our app.
           setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    const unsubscribe = onAuthStateChanged(auth, handleUser);

    return () => unsubscribe();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth, firestore, router]);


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

      if (!userSnap.exists()) {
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
        
        // The useEffect will handle redirection
      }
      // If user exists, the onAuthStateChanged listener will handle setting the user state and redirection.

    } catch (error) {
      console.error("Authentication failed:", error);
    } finally {
      // Don't set loading to false here immediately. 
      // The onAuthStateChanged listener will do it once the user state is fully resolved.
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
      setUser(null);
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
