// variable name during destructuring must be same as the variable name during exporting
const {msg, add, subtract}= require("./math");


// print the message
console.log("Message : ", msg);

// Do addition
console.log("Sum is ", add(5,6));

// Do subtraction
console.log("Subtraction is ", subtract(10,6));