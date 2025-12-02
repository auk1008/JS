
/* Block Scope */
// let and const are block scoped. Exist only within {..} 

if (true) { 
   let x = 20; 
   let y = 30; 

   console.log (x + y); 
}

// console.log(x); // x doesn't exist here 

for (let i = 0; i < 5; i++) { 
   console.log (i+1); 
}

// console.log(i); // i only exists within the loop



/* Function Scope */
// Variables declared inside a function only exist within that function
function greet () { 
   message = "Assalam-o-Alaikum Wa RahmatUllahi Wa Barakatuh!"; 
   console.log (mesage); 
}

greet(); 
console.log(message); 
