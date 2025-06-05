const fs = require("fs");               // import fs module

// create function for logs
function logReqRes(filename){

    //use closure
    return ((req, res, next) => {

        // logs file
        fs.appendFile(filename, `\n${Date.now()}: ${req.ip}: ${req.method}: ${req.path}`, (err, data) => {
            next(); //call to next middleware
        });
    });

};

module.exports = {logReqRes}