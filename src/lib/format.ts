export const formatPrice = (p: { amount: number; currency: string }) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: p.currency }).format(p.amount);
