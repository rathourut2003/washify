
import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      match: /^[0-9]{10}$/,
    },

    vehicle: {
      type: String,
      enum: ["Car", "Bike"],
      required: true,
    },

    service: {
      type: String,
      required: true,
    },

    preferredDate: {
      type: Date,
      required: true,
    },

    preferredTime: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    instructions: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Accepted",
        "Rejected",
        "Partner Assigned",
        "On The Way",
        "In Progress",
        "Completed",
        "Cancelled",
      ],
      default: "Pending",
    },

    confirmedDate: {
      type: Date,
      default: null,
    },

    confirmedTime: {
      type: String,
      default: null,
    },

    partner: {
      name: { type: String, default: null },
      phone: { type: String, default: null },
    },
  },
  {
    timestamps: true,
  }
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
