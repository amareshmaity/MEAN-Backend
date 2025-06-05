const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    age:{
        type:Number,
    },
    email:{
        type: String,
        unique: true
    },
    status: {
        type:Boolean,
    },
    hobbies: {
        type:[String], // array of string
        default: []
    },
    oldField: {
        type:String
    }
},{strict:false});


module.exports = userSchema;