export interface Product {
    id: number;
    name: string;
    price: number;
}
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
export declare function calculateDiscount(product: Product, discount: number): number;
//# sourceMappingURL=library.d.ts.map