
// 1. Variables: let and const 


/* let */

let age = 25;
age = 24; // can ressign
console.log(age); 


/* const */

const name = "Ahmad"; 
// name = "Usman"; // Error
console.log(name); 


const person = { 
   name: "UBS"
}

person.name = "Usama Bin Shakeel"; // ok, you can modify object properties 
console.log(person.name);
person = {}; // cannot reassign the variable itself


// Rule of thumb: use const by default. Only use let when you know that you'll reassign the variable




