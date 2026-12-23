
import express from "express";

import {
  createBooking,
  getBookingById,
  getAllBookings,
  updateBookingApproval,
  assignPartner,
} from "../controllers/bookingController.js";

import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

// =====================================
// ADMIN ROUTES (Protected by JWT)
// =====================================

// Get all customer bookings
router.get("/admin/all", adminAuth, getAllBookings);

// Accept or reject a booking
router.patch(
  "/admin/:id/approval",
  adminAuth,
  updateBookingApproval
);

// Assign cleaning partner
router.patch(
  "/admin/:id/assign-partner",
  adminAuth,
  assignPartner
);

// =====================================
// CUSTOMER ROUTES
// =====================================

// Create new booking
router.post("/", createBooking);

// Get booking details by MongoDB ID
router.get("/:id", getBookingById);

export default router;
