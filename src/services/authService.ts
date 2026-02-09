import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  type User as FirebaseUser
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import type { User } from '../types/userDto';

export const signUp = async (email: string, password: string, displayName: string): Promise<User> => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const firebaseUser = userCredential.user;

  const newUser: User = {
    id: firebaseUser.uid,
    email: firebaseUser.email || email,
    displayName,
    role: 'user',
    createdAt: new Date(),
  };

  await setDoc(doc(db, 'users', firebaseUser.uid), newUser);
  return newUser;
};

export const signIn = async (email: string, password: string): Promise<User> => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const firebaseUser = userCredential.user;

  const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
  if (!userDoc.exists()) {
    throw new Error('User data not found');
  }

  return userDoc.data() as User;
};

export const signOutUser = async (): Promise<void> => {
  await signOut(auth);
};

export const getUserData = async (userId: string): Promise<User | null> => {
  const userDoc = await getDoc(doc(db, 'users', userId));
  if (!userDoc.exists()) {
    return null;
  }
  return userDoc.data() as User;
};

export const getCurrentUser = (): FirebaseUser | null => {
  return auth.currentUser;
};
