// To use exported object, you should import it
const math = require("./math");
// ./ indicates current directory

// print the message
console.log("Message : ", math.msg);

// Do addition
console.log("Sum is ", math.add(5,6));

// Do subtraction
console.log("Subtraction is ", math.subtract(10,6));