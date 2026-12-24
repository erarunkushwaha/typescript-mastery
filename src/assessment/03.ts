/*****
 * 
 * Type erasure
 * 
 * 
 * Write the equivalent emitted JavaScript.
 */

type Role = "admin" | "user";

function getRole<T extends Role>(role: T): T {
  return role;
}

console.log(getRole("admin"));