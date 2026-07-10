/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useCallback, useRef } from "react";
import {
  db,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "../firebase";

// Lazy initializer to set initial state based on userId
const getInitialNotes = (userId) => (userId ? [] : []);

const getInitialLoading = (userId) => (userId !== null && userId !== undefined);

export default function useNotes(userId) {
  const [notes, setNotes] = useState(() => getInitialNotes(userId));
  const [loading, setLoading] = useState(() => getInitialLoading(userId));
  const [error, setError] = useState(null);
  const unsubscribeRef = useRef(null);
  const userIdRef = useRef(userId);

  // Keep ref updated
  useEffect(() => {
    userIdRef.current = userId;
  }, [userId]);

  useEffect(() => {
    // Reset when userId changes to null/undefined
    if (!userId && userIdRef.current) {
      // Use setTimeout to defer state updates (eslint rule)
      const timeoutId = setTimeout(() => {
        setNotes([]);
        setLoading(false);
        setError(null);
      }, 0);
      
      // Clean up subscription if exists
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
        unsubscribeRef.current = null;
      }
      return () => clearTimeout(timeoutId);
    }

    if (!userId) return;

    setLoading(true);
    setError(null);

    // Clean up previous subscription
    if (unsubscribeRef.current) {
      unsubscribeRef.current();
    }

    const notesRef = collection(db, "notes");
    const q = query(
      notesRef,
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );

    // Real-time listener
    unsubscribeRef.current = onSnapshot(
      q,
      (snapshot) => {
        // Check if user is still logged in before updating
        if (userIdRef.current !== userId) return;
        
        const notesData = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
          createdAt: docSnap.data().createdAt?.toDate?.()?.toISOString() || docSnap.data().createdAt,
          updatedAt: docSnap.data().updatedAt?.toDate?.()?.toISOString() || docSnap.data().updatedAt,
        }));
        setNotes(notesData);
        setLoading(false);
      },
      (err) => {
        console.error("Error fetching notes:", err);
        if (userIdRef.current === userId) {
          setError("Failed to load notes. Please try again.");
          setLoading(false);
        }
      }
    );

    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
        unsubscribeRef.current = null;
      }
    };
  }, [userId]);

  const addNote = useCallback(async (text, category = "general") => {
    if (!text.trim()) return false;
    if (!userId) return false;

    try {
      const notesRef = collection(db, "notes");
      await addDoc(notesRef, {
        userId,
        text: text.trim(),
        category,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return true;
    } catch (err) {
      console.error("Error adding note:", err);
      throw err;
    }
  }, [userId]);

  const deleteNote = useCallback(async (id) => {
    if (!id) return;

    try {
      const noteRef = doc(db, "notes", id);
      await deleteDoc(noteRef);
    } catch (err) {
      console.error("Error deleting note:", err);
      throw err;
    }
  }, []);

  const updateNote = useCallback(async (id, text, category) => {
    if (!text.trim()) return false;
    if (!id) return false;

    try {
      const noteRef = doc(db, "notes", id);
      const updateData = {
        text: text.trim(),
        updatedAt: serverTimestamp(),
      };
      if (category !== undefined) {
        updateData.category = category;
      }
      await updateDoc(noteRef, updateData);
      return true;
    } catch (err) {
      console.error("Error updating note:", err);
      throw err;
    }
  }, []);

  return {
    notes,
    loading,
    error,
    addNote,
    deleteNote,
    updateNote,
  };
}
