import mongoose from "mongoose";

const demoSchema = new mongoose.Schema(
  {
    farmerId: [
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
      required: true,
      index: true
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

    crops: {
      type: [String],
    },

    products: {
      type: [String],
      required: true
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

/* compound index */
demoSchema.index({ salesOfficerId: 1, date: 1 });

export default mongoose.model("Demo", demoSchema);
