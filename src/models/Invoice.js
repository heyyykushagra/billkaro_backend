import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  qty: { type: Number, required: true },
  price: { type: Number, required: true },
  total: { type: Number, required: true }
});

const invoiceSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    customerName: {
      type: String,
      required: true
    },
    customerPhone: String,
    items: [itemSchema],

    subTotal: Number,
    gstPercent: Number,
    gstAmount: Number,
    grandTotal: Number
  },
  { timestamps: true }
);

export default mongoose.model("Invoice", invoiceSchema);
