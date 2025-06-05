// import mongoose
const mongoose = require("mongoose");


// Schema: Structure of the user data
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,    // type of first name is string
        required: true,  // first name is required
    },
    lastName: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,   // it will check for unique entry of email (same email must be invalid)
    },
    jobTitle: {
        type: String,
    },
    gender: {
        type: String,
    }
}, { timestamps: true});
// timestamps: true => automatically insert current time in a document in database whenever a document is created or updated

// Create user model
const User = mongoose.model("user", userSchema); // user is the name of model (this will be our database collection name "users" automatically)


// Export User
module.exports = User;