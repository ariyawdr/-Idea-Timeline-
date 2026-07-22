import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, addDoc, updateDoc, deleteDoc, doc, Timestamp, orderBy } from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from './firebase';

export interface Idea {
  id?: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  status: 'raw' | 'review' | 'implemented';
  progress?: number;
  isPinned: boolean;
  createdAt: number;
  userId: string;
  effort?: 'easy' | 'medium' | 'hard';
  impact?: 'low' | 'medium' | 'high';
  targetAudience?: string;
  estimatedCost?: string;
  tags?: string[];
}

export function useIdeas() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth.currentUser) {
      setIdeas([]);
      setLoading(false);
      return;
    }

    const path = `users/${auth.currentUser.uid}/ideas`;
    const q = query(collection(db, path), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ideasData: Idea[] = [];
      snapshot.forEach((doc) => {
        ideasData.push({ id: doc.id, ...doc.data() } as Idea);
      });
      setIdeas(ideasData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
      setLoading(false);
    });

    return unsubscribe;
  }, [auth.currentUser]);

  const addIdea = async (idea: Omit<Idea, 'id' | 'userId' | 'createdAt'>) => {
    if (!auth.currentUser) return;
    const path = `users/${auth.currentUser.uid}/ideas`;
    try {
      const newIdea: Idea = {
        ...idea,
        userId: auth.currentUser.uid,
        createdAt: Date.now()
      };
      await addDoc(collection(db, path), newIdea);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const updateIdea = async (id: string, updates: Partial<Idea>) => {
    if (!auth.currentUser) return;
    const path = `users/${auth.currentUser.uid}/ideas`;
    try {
      const docRef = doc(db, path, id);
      await updateDoc(docRef, updates);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `${path}/${id}`);
    }
  };

  const deleteIdea = async (id: string) => {
    if (!auth.currentUser) return;
    const path = `users/${auth.currentUser.uid}/ideas`;
    try {
      const docRef = doc(db, path, id);
      await deleteDoc(docRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${path}/${id}`);
    }
  };

  return { ideas, loading, addIdea, updateIdea, deleteIdea };
}
