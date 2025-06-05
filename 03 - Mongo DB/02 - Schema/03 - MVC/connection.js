const mongoose = require("mongoose");   // import mongoose

async function connectMongoDB(url){
    // Connection with database
    return mongoose.connect(url);  // return promises
};

module.exports = {
    connectMongoDB,
};


