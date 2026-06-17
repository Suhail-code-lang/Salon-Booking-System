// src/hooks/useBookings.js
import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../firebase/config";

export function useBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  // Real-time listener for admin dashboard
  const subscribeToBookings = (callback) => {
    const q = query(collection(db, "bookings"), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      callback(data);
    });
  };

  // Get booked slots for a specific date
  const getBookedSlots = async (date) => {
    try {
      const q = query(
        collection(db, "bookings"),
        where("date", "==", date),
        where("status", "!=", "cancelled")
      );
      const snapshot = await getDocs(q);
      const booked = [];
      snapshot.docs.forEach((doc) => {
        const data = doc.data();
        // Block the slot and any overlapping ones based on duration
        booked.push(...(data.blockedSlots || [data.time]));
      });
      return booked;
    } catch (err) {
      console.error("Error fetching slots:", err);
      return [];
    }
  };

  // Create a new booking
  const createBooking = async (bookingData) => {
    setLoading(true);
    try {
      const docRef = await addDoc(collection(db, "bookings"), {
        ...bookingData,
        status: "confirmed",
        createdAt: serverTimestamp(),
      });
      setLoading(false);
      return { success: true, id: docRef.id };
    } catch (err) {
      console.error("Error creating booking:", err);
      setLoading(false);
      return { success: false, error: err.message };
    }
  };

  return { bookings, loading, subscribeToBookings, getBookedSlots, createBooking };
}
