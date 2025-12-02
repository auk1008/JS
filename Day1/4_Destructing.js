

const colors = ["red", "green", "blue"]; 

// Old way: 
const first = colors[0]; 
const second = colors[1]; 


// Destructing Way
const [f, s, t] = colors; 

console.log(f); 
console.log(s); 
console.log(t); 

console.log("----------------------------------");

// Skip items
const sports = ["football", "cricket", "MMA"]; 
const [foot, , mma] = sports; 

console.log (foot); 
console.log (mma);

console.log("----------------------------------");


// Default values 
const fruits = ["apple", "mangoe", "banana"]; 
const [a, m, b, p = "peach"] = fruits; 

console.log (a); 
console.log (p); 



console.log("----------------------------------");

// Rest Pattern
const [x,y,...z]= [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; 
console.log(x); 
console.log(y); 
console.log(z); 




console.log("----------------------------------");



/* Object Destructing */

const person = {
   name: "Alice",
   age: 25,
  city: "NYC"
};

// Old way
// const name = person.name;
// const age = person.age;

// Destructuring way
const { name, age, city } = person;
console.log(name); // "Alice"
console.log(age);  // 25 

console.log("----------------------------------");


// Default Values
const {name2, age2, country = "USA"} = person;
console.log (country);  


// Nested Destructing

const user = { 
   id: 1, 
   info: { 
      name: "ahmad", 
      email: "ahmad123@gmail.com", 
      cnic: 123456
   }
}

const { info:{ email, cnic}  } = user; 

console.log (email); 
console.log (cnic); 


const {id, ...obj} = user; 
console.log(id); // 1 
console.log(obj); // rest of the object




console.log("----------------------------------");
/* Spread Operators */

let arr1 = [1,2,3,4,5]; 
arr2 = [...arr1]; 
console.log (arr2); 


arr2.push(6); 
console.log(arr2);
console.log(arr1); // remains the same


console.log("----------------------------------");

const fs = ["peach", "grapes"]; 
const veggies = ["carrot", "broccoli"]; 
const food = [...fs, ...veggies]; 
console.log(food); 


console.log("----------------------------------");

const numbers = [1, 2, 3]; 
const moreNumbers = [0, ...numbers, 4]; 
console.log(moreNumbers); 




// object spread
console.log("----------------------------------");


const obj1 = { 
   foo: "bar"
}; 

const obj2 = { 
   xiaomi: "redmi"
}; 


// cloning 
const clone = { ...obj1 }; 
console.log(clone); 


// combining
const obj3 = {...obj1, ...obj2}; 
console.log (obj3); 


// overriding properties
const defaults = {color: "blue", size: "medium"}; 
const custom = { ...defaults, color: "yellow"}; 
console.log(custom); 