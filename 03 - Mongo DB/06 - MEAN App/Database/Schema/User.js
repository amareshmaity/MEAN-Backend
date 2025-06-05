// import mongoose
const mongoose = require('mongoose');

// user schema with validation
module.exports = new mongoose.Schema({
    name:{
        type: String,

        // custom validation
        required: [true, 'Name is required'],
        minlength: [3, "Name must be atleast 3 characters long"],
        maxlength: [50, 'Name must be less than 50 characters']
    },
    age: {
        type: Number,
        required:[true, "age is required"],
        min:[0,''],
        max:[120,'']
    },
    email:{
        type: String,
        required: [true, "email is required"],
        validate:{
            validator: function(v){
                return /^\S+@\S+\.\S+$/.test(v) // this validation is to prevent white space only
            },
            message: props => `${props.value} is not a valid email`
        }
    },
    password:{
        type:String,
        required: [true, 'Password is required'],
        minlength: [8, 'Password must be atleast 8 characters long']
    }
        
    
})

// Note: you should do validation in backend as well as frontend
