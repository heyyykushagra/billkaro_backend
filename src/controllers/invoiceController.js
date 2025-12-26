import Invoice from "../models/invoice.js";
import { calculateTotals } from "../utils/calcGST.js";

export const createInvoice = async (req, res) => {
  try {
    const { customerName, customerPhone, items, gstPercent } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Items required" });
    }

    const totals = calculateTotals(items, gstPercent);

    const invoice = await Invoice.create({
      user: req.user._id,
      customerName,
      customerPhone,
      items: totals.items,
      subTotal: totals.subTotal,
      gstPercent,
      gstAmount: totals.gstAmount,
      grandTotal: totals.grandTotal
    });

    res.status(201).json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyInvoices = async (req, res) => {
  const invoices = await Invoice.find({ user: req.user._id });
  res.json(invoices);
};
