
// Exercise 1: Extract Data
// Given this array, extract the first and last items:

const items = ["apple", "banana", "cherry", "date"];

const [apple, , , date] = items; 

console.log (apple); 
console.log (date); 


// Exercise 2: Swap Values
// Use destructuring to swap these variables in one line:

let x = 10, y  = 20; 
[y, x] = [x, y]; 
console.log(x, y); // Should log: 20, 10



// Exercise 3: Object Extraction
// Extract title and year from this movie object:

const movie = {
  title: "Inception",
  director: "Nolan",
  year: 2010,
  rating: 8.8
};

const {title, year} = movie; 
console.log(title, year); // Should log: "Inception", 2010


// Exercise 4: Merge Objects
// Combine these objects, but override the price:
const product = { name: "Laptop", price: 1000 };
const discount = { price: 800, inStock: true };
// Create a new object with name: "Laptop", price: 800, inStock: true

const productDiscount = { ...product, ...discount}
console.log(productDiscount); 



// Exercise 5: Rest Parameters
// Write a function that takes a first name and any number of hobbies:

function introduce(name, ...hobbies) {

   console.log(...hobbies);  // Don't know yet

}

introduce("Alice", "reading", "gaming", "cooking");
// Should log: "Alice likes: reading, gaming, cooking"


// Exercise 6: Nested Challenge
// Extract the street name from this nested object:

const user = {
  name: "Bob",
  address: {
      street: "123 Main St",
      city: "NYC"
  }
};

// Extract street using destructuring
const { address:{street} } = user; 
console.log(street); 

