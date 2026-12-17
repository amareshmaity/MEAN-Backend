const mongoose = require("mongoose");

// url Schema (Blueprint)
const urlShcema = new mongoose.Schema({

    // for short id
    shortId: {
        type: String,
        required: true,
        unique: true
    },
    
    // actual url
    redirectURL: {
        type: String,
        required: true,
    },
    visitHistory: [
        {timeStamp: {type: Number}}
    ]
}, {timestamps: true});

// URL model
const URL = mongoose.model("url", urlShcema);

//export
module.exports = URL;