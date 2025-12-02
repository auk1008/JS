
// Ex # 01 

let a = 1; 

if (true) { 
   let a = 3; 
   console.log(a); 
}

console.log(a); 




// Ex # 02 - Const Confusion 

const arr = [1, 2, 3];
arr.push(4);        // Line A - modifying is ok
// arr = [5, 6];       // Line B - reassigning causes error for const variables

const obj = { x: 10 };
obj.x = 20;         // Line C - ok
// obj = { y: 30 };    // Line D - error




// Ex # 03
console.log("--------------------");

for (var i = 0; i < 3; i++) {
   setTimeout(() => console.log(i), 100); 
}

// Currently logs: 3, 3, 3
// The key insight is: var creates one shared variable, let creates a new variable per iteration.



// Ex # 04 
console.log("--------------------");

function outer() {
   let secret = "password";
   
   function inner() {
      console.log(secret);
   }
   
   inner();
}

outer();
// console.log(secret); // ?




// Ex # 05 - Hoisting Hunt 
sayHi();

function sayHi() {
  console.log("Hi!");
}



// Ex # 06 
// sayBye();

const sayBye = () => {
  console.log("Bye!");
};

// console.log(typeof(sayBye))



// Ex # 07

function f () { 
   var g = 1;        // var is function scoped
   console.log(g); 
}


f(); 
// console.log(g); // not defined


