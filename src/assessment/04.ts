/*****
 * 
 * Runtime safety
 * 
 * 
 * Answer these three questions:
- Will TypeScript report an error?
- What will happen at runtime?
- How would you fix it safely?
 */


interface User {
  name: string;
  age: number;
}

const data = '{"name":"Alex","age":"25"}';

const user: User = JSON.parse(data);

console.log(user.age.toFixed(2));


/**** 
 * 
error 
beacuse here age:"25" is string and we are using .toFixed(2) on string
to fix it make age:25 as nummber

 */