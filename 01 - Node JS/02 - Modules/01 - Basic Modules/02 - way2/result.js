// To use exported object, you should import it
// During import the object from ./math, you can do destructuring: in this case, you can save all the elements of objects in separate variables
// Notes: elements inside objects during destructuring must be same as elements of object during exporting
const {msg, add, subtract}= require("./math");

// import single object
const message = require("./math").msg;


// print the message
console.log("Message : ", msg);

// Do addition
console.log("Sum is ", add(5,6));

// Do subtraction
console.log("Subtraction is ", subtract(10,6));

// print message
console.log(message);