
// Hoisting is of 2 types in JavaScript: 

// 1. Varaible Hoisting
// 2. Function Hoisting


/* 1. Variable Hoisting */

// When we declare a variable using var, it is hoisted to the top of its current scope. 
// Default value is undefined. 

console.log(message); // undefined 
var message;  


// Or 

var message2; 
console.log (message2); 



// When we declare a variable using let or const, it is hoisted to the top of its current scope. 
// However, the variable does not have the default value when it is hoisted (unlike when declared using var)

// console.log(message3); // ReferenceError: Cannot access 'message3' before initialization
// let message3; 



/* Function Hoisting */ 

ubs(); 

function ubs () { 
   console.log("Usama Bin Shakeel - CEO Granjur"); 
   console.log("December 2, 2025"); 
}




/* Initializations are not hoisted */

console.log(number); 
var number = 5; 


// Equivalent to 

var number2;  
console.log(number2); 
number2 = 5; 

// only the declaration moves to the top - initialization part remains in the original place. 



