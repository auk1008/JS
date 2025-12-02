

// A)
for (let i = 0; i < 2; i++) {
  setTimeout(() => console.log(i), 0);
}



// B)
let i = 0;
for (; i < 2; i++) {
  setTimeout(() => console.log(i), 0);
}


// A) Logs: 0, 1 (each iteration gets its own i)
// B) Logs: 2, 2 (only ONE i exists outside the loop)
