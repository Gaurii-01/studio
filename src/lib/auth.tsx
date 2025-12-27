'use client';
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import type { User } from '@/lib/types';
import { useFirebase } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { setDocumentNonBlocking } from '@/firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (role: 'teacher' | 'student') => void;
  logout: () => void;
  setUserRole: (role: 'teacher' | 'student') => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { auth, firestore } = useFirebase();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDocRef = doc(firestore, 'users', firebaseUser.uid);
        const userDoc = await getDoc(userDocRef);

        if (userDoc.exists()) {
          const userData = userDoc.data() as User;
          setUser(userData);
          // Redirect if they are on a page they shouldn't be on after login
          if (pathname === '/login' || pathname === '/role-select') {
             router.push(userData.role === 'teacher' ? '/teacher/dashboard' : '/join');
          }
        } else {
          // This case handles a new user who has signed in but doesn't have a record.
          // We don't know their role yet, so we'll set a temporary user object
          // and send them to the role selection page.
          const newUser: User = {
            id: firebaseUser.uid,
            name: firebaseUser.displayName || 'New User',
            email: firebaseUser.email || '',
            photoURL: firebaseUser.photoURL || '',
            role: 'student', // temporary default
          };
          setUser(newUser);
          if (pathname !== '/role-select') {
             router.push('/role-select');
          }
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth, firestore]);

  const login = async (role: 'teacher' | 'student') => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const firebaseUser = result.user;

      const userDocRef = doc(firestore, 'users', firebaseUser.uid);
      const userDoc = await getDoc(userDocRef);

      if (!userDoc.exists()) {
        const newUser: User = {
          id: firebaseUser.uid,
          name: firebaseUser.displayName || 'New User',
          email: firebaseUser.email || '',
          photoURL: firebaseUser.photoURL || '',
          role: role,
          createdAt: new Date(),
        };
        // Use non-blocking write
        setDocumentNonBlocking(userDocRef, newUser, { merge: true });
        setUser(newUser); // Set user in state immediately
        router.push(role === 'teacher' ? '/teacher/dashboard' : '/join');
      } else {
         const existingUser = userDoc.data() as User;
         setUser(existingUser);
         router.push(existingUser.role === 'teacher' ? '/teacher/dashboard' : '/join');
      }

    } catch (error: any) {
      console.error('Login Error:', error);
      toast({
        variant: 'destructive',
        title: 'Sign-in Failed',
        description:
          error.code === 'auth/popup-closed-by-user'
            ? 'Sign-in was cancelled.'
            : 'There was an issue signing you in.',
      });
      setUser(null);
    } finally {
       setLoading(false);
    }
  };

  const setUserRole = async (role: 'teacher' | 'student') => {
    if (!user) return;

    setLoading(true);
    const updatedUser: User = { ...user, role };
    const userDocRef = doc(firestore, 'users', user.id);
    
    try {
        await setDoc(userDocRef, { role: role, id: user.id, name: user.name, email: user.email, photoURL: user.photoURL, createdAt: user.createdAt || serverTimestamp() }, { merge: true });
        setUser(updatedUser);
        // The action will handle the redirect
    } catch(error: any) {
         console.error("Failed to set user role:", error);
         toast({
            variant: 'destructive',
            title: 'Update failed',
            description: "Could not save your role. Please try again."
         })
    } finally {
        setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      setUser(null);
      router.push('/');
    } catch (error: any) {
      console.error('Logout Error:', error);
      toast({
        variant: 'destructive',
        title: 'Logout Failed',
        description: 'Could not log you out. Please try again.',
      });
    } finally {
      setLoading(false);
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
