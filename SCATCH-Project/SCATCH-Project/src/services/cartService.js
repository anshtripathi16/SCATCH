import { COUPONS } from "../data/products";

export const cartService = {
  validateCoupon: (code, subtotal) => {
    const coupon = COUPONS.find((c) => c.code.toUpperCase() === code.trim().toUpperCase());
    if (!coupon) return { valid: false, message: "Invalid Coupon Code" };

    if (subtotal < coupon.minOrder) {
      return {
        valid: false,
        message: `Minimum order value ₹${coupon.minOrder} required for ${coupon.code}`,
      };
    }

    let discountAmount = 0;
    if (coupon.discount) {
      discountAmount = coupon.discount;
    } else if (coupon.percent) {
      discountAmount = Math.min(
        Math.round((subtotal * coupon.percent) / 100),
        coupon.maxDiscount || 999
      );
    }

    return {
      valid: true,
      coupon,
      discountAmount,
      message: `Coupon ${coupon.code} Applied Successfully!`,
    };
  },
};
