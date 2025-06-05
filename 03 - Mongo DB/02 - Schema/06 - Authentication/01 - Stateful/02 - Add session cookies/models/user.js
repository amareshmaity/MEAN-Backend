const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    }
},
{
    timestamps: true 
}
);


// create model
const User = mongoose.model("user", userSchema); // user is for automatically create collection(users)


module.exports = User;