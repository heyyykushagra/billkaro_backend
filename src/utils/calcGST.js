export const calculateTotals = (items, gstPercent) => {
  let subTotal = 0;

  items.forEach(item => {
    item.total = item.qty * item.price;
    subTotal += item.total;
  });

  const gstAmount = (subTotal * gstPercent) / 100;
  const grandTotal = subTotal + gstAmount;

  return { subTotal, gstAmount, grandTotal, items };
};
