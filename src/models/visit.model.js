import mongoose from "mongoose";

const visitSchema = new mongoose.Schema(
  {
    farmerIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "farmer",
        required: true
      }
    ],

    salesOfficerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "salesOfficer",
      required: true,
      index: true
    },

    date: {
      type: Date,
      required: true
    },

    startTime: {
      type: String,
      required: true,
      match: /^([01]\d|2[0-3]):([0-5]\d)$/
    },

    endTime: {
      type: String,
      default: null,
      match: /^([01]\d|2[0-3]):([0-5]\d)$/
    },

    location: {
      type: String,
      required: true,
      trim: true
    },
    latitude: Number,
    longitude: Number
  },
  { timestamps: true }
);

export default mongoose.model("Visit", visitSchema);
