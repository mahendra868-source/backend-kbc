import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },
  quantity: Number,
  unitPrice: Number,
  subTotal: Number
});

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      unique: true,
      required: true
    },

    farmerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "farmer",
      required: true
    },

    salesOfficerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SalesOfficer",
      default: null
    },

    items: [orderItemSchema],

    totalItems: Number,
    totalPrice: Number,

    paidAmount: {
      type: Number,
      default: 0
    },

    paymentMethod: {
      type: String,
      enum: ["online", "cash"],
      required: true
    },

    utrId: {
      type: String,
      default: null
    },

    paymentProof: {
      type: String, // Cloudinary URL
      default: null
    },

    location: {
     type : String
    },

    orderStatus: {
      type: String,
      enum: ["placed", "confirmed", "delivered", "cancelled"],
      default: "placed"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
