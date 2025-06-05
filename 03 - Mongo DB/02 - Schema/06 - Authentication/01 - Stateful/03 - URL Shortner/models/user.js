const mongoose = require("mongoose");

// user shcema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,  
    },
    password: {
        type: String,
        required: true,
        
    },
},
{
    timestamps: true
});

// create model
const User = mongoose.model("user", userSchema);  // user is for automatically create collection(users)

// export
module.exports = User;