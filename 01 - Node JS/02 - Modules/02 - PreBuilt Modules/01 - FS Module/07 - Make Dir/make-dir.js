const fs = require("fs");

// make a single directory
fs.mkdirSync("my-docs");

// make nested directory
fs.mkdirSync("my-docs1/a/b", {recursive:true});