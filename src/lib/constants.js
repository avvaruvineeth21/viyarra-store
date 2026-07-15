// Central place to rebrand the store. Change STORE_NAME and colors in
// tailwind (see globals.css) to match your brand.
export const STORE_NAME = process.env.NEXT_PUBLIC_STORE_NAME || "VIYARRA";
export const STORE_TAGLINE = "Elegance, Redefined";
export const CURRENCY_SYMBOL = "₹";

export const CATEGORIES = ["Men", "Women", "Kids", "Accessories"];
export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

// Orders placed before admin approval sit in this status.
export const ORDER_STATUSES = [
  "placed",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
];
