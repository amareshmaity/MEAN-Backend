const fs = require("fs");


const stats = fs.statSync("./myfile.txt");
console.log(stats);