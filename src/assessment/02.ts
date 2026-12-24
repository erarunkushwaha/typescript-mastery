

/*****
 * 
 * Type space and value space
 * 
 * 
 * Will this compile? Explain why.
 */


interface Person {
  name: string;
}

const Person = {
  name: "Alex",
};

const employee: Person = Person;

console.log(Person);



/**** 
 * 
{ name: 'Alex' }

we cannot console.log the interface beaucuse wehen it convert it js ts types will be erased
so it print Person object

 */