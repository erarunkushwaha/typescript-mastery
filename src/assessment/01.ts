
/*****
 * 
 * Runtime behavior
 * 
 * 
 * What will be printed and why?
 */

const value: unknown = "500";

const amount = value as number;

console.log(typeof amount);
console.log(amount + 100);


/**** 
 * 
string
500100 

beacuse value is 500 and type is string
here amount is also string we supress error by type assesrion, saying ts compiler to asume that value as numver
but while execution js engine read it as string
and string + number is string

 */