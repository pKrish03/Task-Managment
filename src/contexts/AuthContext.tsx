
import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile as firebaseUpdateProfile,
} from 'firebase/auth';
import { ref, set, get, update, onValue } from 'firebase/database';
import { auth, db, googleProvider } from '@/lib/firebase';
import { User } from '@/types/task';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  register: (name: string, email: string, password: string, role: 'admin' | 'member') => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userRef = ref(db, 'users/' + firebaseUser.uid);
        const snapshot = await get(userRef);
        if (snapshot.exists()) {
          setUser(snapshot.val() as User);
        }
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });
    return unsubscribe;
  }, []);

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const loginWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    const fb = result.user;
    const userRef = ref(db, 'users/' + fb.uid);
    const snapshot = await get(userRef);
    if (!snapshot.exists()) {
      const newUser: User = {
        id: fb.uid,
        name: fb.displayName || 'Google User',
        email: fb.email || '',
        role: 'member',
        createdAt: new Date().toISOString(),
      };
      await set(userRef, newUser);
    }
  };

  const register = async (name: string, email: string, password: string, role: 'admin' | 'member') => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await firebaseUpdateProfile(result.user, { displayName: name });
    const newUser: User = {
      id: result.user.uid,
      name,
      email,
      role,
      createdAt: new Date().toISOString(),
    };
    await set(ref(db, 'users/' + result.user.uid), newUser);
    setUser(newUser);
  };

  const logout = () => signOut(auth);

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    await update(ref(db, 'users/' + user.id), updates);
    setUser(updated);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, loginWithGoogle, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

