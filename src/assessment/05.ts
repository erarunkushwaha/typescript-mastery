/*****
 * 
   Class types
 * 

   Explain the difference between A and B and create a valid variable of each type.
 */


class Animal {
  constructor(public name: string) {}
}

type A = Animal;

type B = typeof Animal;

