// Firebase Config and Integrations
const firebaseConfig = {
  apiKey: "AIzaSyCCe4q42iDzVm0XngGLJcMU1ensVuAuCTA",
  authDomain: "e-commerce-websites-aa320.firebaseapp.com",
  projectId: "e-commerce-websites-aa320",
  storageBucket: "e-commerce-websites-aa320.firebasestorage.app",
  messagingSenderId: "829978868952",
  appId: "1:829978868952:web:cee70b086a3942a3496bad",
  measurementId: "G-HBHCFG56G6"
};

// Initialize Firebase if it hasn't been initialized already
if (typeof firebase !== 'undefined') {
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
} else {
  console.warn("Firebase SDK not loaded yet. Make sure to include Firebase script tags in HTML before this config.");
}

// References
const auth = typeof firebase !== 'undefined' ? firebase.auth() : null;
const db = typeof firebase !== 'undefined' ? firebase.firestore() : null;

/**
 * Cloudinary Image Upload
 * Uploads a file directly to Cloudinary using an unsigned upload preset
 */
async function uploadImageToCloudinary(file) {
  const cloudName = "dbvuzbb4p";
  const uploadPreset = "e-commerce";
  const url = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  try {
    const response = await fetch(url, {
      method: "POST",
      body: formData
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.error?.message || "Failed to upload image to Cloudinary");
    }

    const data = await response.json();
    return data.secure_url;
  } catch (error) {
    console.error("Cloudinary Upload Error:", error);
    throw error;
  }
}

/**
 * Get User Profile from Firestore
 */
async function getUserProfile(uid) {
  if (!db) return null;
  try {
    const doc = await db.collection("users").doc(uid).get();
    if (doc.exists) {
      return doc.data();
    }
    return null;
  } catch (error) {
    console.error("Error getting user profile:", error);
    throw error;
  }
}

/**
 * Update/Create User Profile in Firestore
 */
async function updateUserProfile(uid, data) {
  if (!db) return;
  try {
    await db.collection("users").doc(uid).set(data, { merge: true });
    console.log("User profile updated successfully in Firestore.");
  } catch (error) {
    console.error("Error updating user profile:", error);
    throw error;
  }
}

/**
 * Add Booking to Firestore (with guest fallback support)
 */
async function addBooking(bookingData) {
  if (!db || !bookingData.userId || bookingData.userId === "guest") {
    const localBookings = JSON.parse(localStorage.getItem("roamify_bookings") || "[]");
    const newBooking = {
      id: "b_" + Date.now(),
      createdAt: new Date().toISOString(),
      ...bookingData,
      status: "Confirmed"
    };
    localBookings.push(newBooking);
    localStorage.setItem("roamify_bookings", JSON.stringify(localBookings));
    return newBooking;
  }

  try {
    const docRef = await db.collection("bookings").add({
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      ...bookingData,
      status: "Confirmed"
    });
    
    return {
      id: docRef.id,
      ...bookingData,
      status: "Confirmed"
    };
  } catch (error) {
    console.error("Error adding booking to Firestore:", error);
    throw error;
  }
}

/**
 * Get All Bookings for User (combining Firestore and LocalStorage fallback)
 */
async function getUserBookings(uid) {
  const localBookings = JSON.parse(localStorage.getItem("roamify_bookings") || "[]");

  if (!db || !uid || uid === "guest") {
    return localBookings.reverse();
  }

  try {
    const snapshot = await db.collection("bookings")
      .where("userId", "==", uid)
      .get();
    
    const dbBookings = [];
    snapshot.forEach(doc => {
      const data = doc.data();
      let dateString = data.createdAt;
      if (data.createdAt && typeof data.createdAt.toDate === 'function') {
        dateString = data.createdAt.toDate().toISOString();
      }
      dbBookings.push({
        id: doc.id,
        ...data,
        createdAt: dateString
      });
    });

    const combined = [...dbBookings, ...localBookings.filter(b => b.userId === uid || b.userId === "guest")];
    return combined.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return localBookings.reverse();
  }
}

/**
 * Cancel a Booking in Firestore or LocalStorage
 */
async function cancelBooking(bookingId) {
  if (bookingId.startsWith("b_")) {
    const localBookings = JSON.parse(localStorage.getItem("roamify_bookings") || "[]");
    const index = localBookings.findIndex(b => b.id === bookingId);
    if (index !== -1) {
      localBookings[index].status = "Cancelled";
      localStorage.setItem("roamify_bookings", JSON.stringify(localBookings));
      return true;
    }
    return false;
  }

  if (!db) {
    throw new Error("Firestore not initialized");
  }

  try {
    await db.collection("bookings").doc(bookingId).update({
      status: "Cancelled"
    });
    return true;
  } catch (error) {
    console.error("Error cancelling booking in Firestore:", error);
    throw error;
  }
}

/**
 * Add Review to Firestore
 */
async function addReview(reviewData) {
  if (!db) {
    const localReviews = JSON.parse(localStorage.getItem("roamify_reviews") || "[]");
    const newReview = {
      id: "r_" + Date.now(),
      createdAt: new Date().toISOString(),
      ...reviewData
    };
    localReviews.push(newReview);
    localStorage.setItem("roamify_reviews", JSON.stringify(localReviews));
    return newReview;
  }

  try {
    const docRef = await db.collection("reviews").add({
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      ...reviewData
    });
    return {
      id: docRef.id,
      ...reviewData
    };
  } catch (error) {
    console.error("Error saving review:", error);
    throw error;
  }
}

/**
 * Get Reviews for Hotel
 */
async function getReviewsForHotel(hotelId) {
  const localReviews = JSON.parse(localStorage.getItem("roamify_reviews") || "[]");
  const filteredLocal = localReviews.filter(r => r.hotelId === hotelId);

  if (!db) {
    return filteredLocal.reverse();
  }

  try {
    const snapshot = await db.collection("reviews")
      .where("hotelId", "==", hotelId)
      .get();

    const dbReviews = [];
    snapshot.forEach(doc => {
      const data = doc.data();
      let dateString = data.createdAt;
      if (data.createdAt && typeof data.createdAt.toDate === 'function') {
        dateString = data.createdAt.toDate().toISOString();
      }
      dbReviews.push({
        id: doc.id,
        ...data,
        createdAt: dateString
      });
    });

    const combined = [...dbReviews, ...filteredLocal];
    return combined.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return filteredLocal.reverse();
  }
}

/* ==========================================================================
   Admin Trips / Cards Database Integration
   ========================================================================== */

/**
 * Add a Custom Trip Card (Admin)
 */
async function addTrip(tripData) {
  if (!db) {
    // Local storage fallback for admin additions (in case of offline sandbox testing)
    const localTrips = JSON.parse(localStorage.getItem("roamify_custom_trips") || "[]");
    const newTrip = {
      id: "t_" + Date.now(),
      createdAt: new Date().toISOString(),
      ...tripData
    };
    localTrips.push(newTrip);
    localStorage.setItem("roamify_custom_trips", JSON.stringify(localTrips));
    return newTrip;
  }

  try {
    const docRef = await db.collection("trips").add({
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      ...tripData
    });
    return {
      id: docRef.id,
      ...tripData
    };
  } catch (error) {
    console.error("Error adding trip to Firestore:", error);
    throw error;
  }
}

/**
 * Get Custom Stays/Trips added by Admin
 */
async function getTrips() {
  const localTrips = JSON.parse(localStorage.getItem("roamify_custom_trips") || "[]");

  if (!db) {
    return localTrips.reverse();
  }

  try {
    const snapshot = await db.collection("trips").get();
    const dbTrips = [];
    snapshot.forEach(doc => {
      dbTrips.push({
        id: doc.id,
        ...doc.data()
      });
    });

    const combined = [...dbTrips, ...localTrips];
    return combined.reverse(); // Newest first
  } catch (error) {
    console.error("Error loading custom trips from Firestore:", error);
    return localTrips.reverse();
  }
}

/**
 * Delete a Trip Card (Admin)
 */
async function deleteTrip(tripId) {
  if (tripId.startsWith("t_")) {
    const localTrips = JSON.parse(localStorage.getItem("roamify_custom_trips") || "[]");
    const filtered = localTrips.filter(t => t.id !== tripId);
    localStorage.setItem("roamify_custom_trips", JSON.stringify(filtered));
    return true;
  }

  if (!db) {
    throw new Error("Firestore not initialized");
  }

  try {
    await db.collection("trips").doc(tripId).delete();
    return true;
  } catch (error) {
    console.error("Error deleting trip in Firestore:", error);
    throw error;
  }
}

// Export references globally
window.auth = auth;
window.db = db;
window.uploadImageToCloudinary = uploadImageToCloudinary;
window.getUserProfile = getUserProfile;
window.updateUserProfile = updateUserProfile;
window.addBooking = addBooking;
window.getUserBookings = getUserBookings;
window.cancelBooking = cancelBooking;
window.addReview = addReview;
window.getReviewsForHotel = getReviewsForHotel;
window.addTrip = addTrip;
window.getTrips = getTrips;
window.deleteTrip = deleteTrip;

/**
 * Get ALL Bookings from Firestore (Admin Only)
 * Returns all bookings across all users for the admin dashboard
 */
async function getAllBookings() {
  const localBookings = JSON.parse(localStorage.getItem("roamify_bookings") || "[]");

  if (!db) {
    return localBookings.reverse();
  }

  try {
    const snapshot = await db.collection("bookings")
      .orderBy("createdAt", "desc")
      .get();

    const dbBookings = [];
    snapshot.forEach(doc => {
      const data = doc.data();
      let dateString = data.createdAt;
      if (data.createdAt && typeof data.createdAt.toDate === 'function') {
        dateString = data.createdAt.toDate().toISOString();
      }
      dbBookings.push({
        id: doc.id,
        ...data,
        createdAt: dateString
      });
    });

    // Combine Firestore and localStorage bookings
    const combined = [...dbBookings, ...localBookings];
    return combined.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } catch (error) {
    console.error("Error fetching all bookings:", error);
    return localBookings.reverse();
  }
}

window.getAllBookings = getAllBookings;
