const mongoose = require("mongoose");

// url Schema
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
    ],

    // we add id inside createdby which refers to the users
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
    }
}, {timestamps: true});

// URL model
const URL = mongoose.model("url", urlShcema);

//export
module.exports = URL;