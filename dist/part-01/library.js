"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateDiscount = calculateDiscount;
/**
 * Calculates the discounted price of a product.
 *
 * @param product - The product being purchased.
 * @param discount - Discount percentage from 0 to 100.
 * @returns The price after applying the discount.
 *
 * @example
 * ```ts
 * calculateDiscount(
 *   { id: 1, name: "Keyboard", price: 100 },
 *   20
 * );
 * // 80
 * ```
 */
function calculateDiscount(product, discount) {
    if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
        throw new RangeError("Discount must be between 0 and 100");
    }
    return product.price * (1 - discount / 100);
}
//# sourceMappingURL=library.js.map