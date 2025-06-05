// create function for addition
function add(a, b){
    return a+b;
}


// create function for subtraction
function subtract(a, b){
    return a-b;
}

// create message
const msg = "Hello user";

// If you want to export all functions and variables, you should use object
module.exports = {add, subtract, msg};