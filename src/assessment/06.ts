/****
 * 
 * Requirements:
- Validate the input at runtime.
- Reject null.
- Reject incorrect property types.
- Reject negative and non-finite prices.
- Throw a meaningful error for invalid input.
- Do not use any.
- Do not use as Product.
- Include professional documentation with @param, @returns, @throws and @example.
 */

interface Product {
  id: number;
  title: string;
  price: number;
}

function parseProduct(input: unknown): Product {
  // Your implementation
}