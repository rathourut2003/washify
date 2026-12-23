
import Booking from "../models/Booking.js";

// 1. Create a new booking
export const createBooking = async (req, res) => {
  try {
    const {
      customerName,
      phone,
      vehicle,
      service,
      preferredDate,
      preferredTime,
      address,
      instructions,
    } = req.body;

    if (
      !customerName ||
      !phone ||
      !vehicle ||
      !service ||
      !preferredDate ||
      !preferredTime ||
      !address
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    const booking = await Booking.create({
      customerName,
      phone,
      vehicle,
      service,
      preferredDate,
      preferredTime,
      address,
      instructions,
    });

    return res.status(201).json({
      success: true,
      message: "Booking request submitted successfully!",
      booking,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 2. Get booking by MongoDB ID
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    return res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid booking ID.",
    });
  }
};

// 3. Get all bookings for Admin Dashboard
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      total: bookings.length,
      bookings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch bookings.",
      error: error.message,
    });
  }
};

// 4. Admin: Accept or Reject Booking
export const updateBookingApproval = async (req, res) => {
  try {
    const { status, confirmedDate, confirmedTime } = req.body;

    if (!["Accepted", "Rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Accepted or Rejected.",
      });
    }

    if (
      status === "Accepted" &&
      (!confirmedDate || !confirmedTime)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide confirmed date and time.",
      });
    }

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    if (booking.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending bookings can be approved or rejected.",
      });
    }

    booking.status = status;

    if (status === "Accepted") {
      booking.confirmedDate = confirmedDate;
      booking.confirmedTime = confirmedTime;
    } else {
      booking.confirmedDate = null;
      booking.confirmedTime = null;
    }

    await booking.save();

    return res.status(200).json({
      success: true,
      message: `Booking ${status.toLowerCase()} successfully.`,
      booking,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const assignPartner = async (req, res) => {
  try {
    const { id } = req.params;
    const { partnerName, partnerPhone } = req.body;

    if (!partnerName?.trim() || !/^[0-9]{10}$/.test(partnerPhone || "")) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid partner name and 10-digit phone number.",
      });
    }

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    if (booking.status !== "Accepted") {
      return res.status(400).json({
        success: false,
        message: "Only accepted bookings can receive a partner.",
      });
    }

    booking.partner = {
      name: partnerName.trim(),
      phone: partnerPhone,
    };

    booking.status = "Partner Assigned";

    await booking.save();

    return res.status(200).json({
      success: true,
      message: "Cleaning partner assigned successfully!",
      booking,
    });

  } catch (error) {
    console.error("Partner Assignment Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to assign cleaning partner.",
    });
  }
};
