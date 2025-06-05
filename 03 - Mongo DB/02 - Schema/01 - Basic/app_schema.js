// import mongoose
const mongoose = require("mongoose");

// url
const url = "mongodb://127.0.0.1:27017/schema_db" ;

// Define a schema (schema defines the structure and validation)
const userSchema = new mongoose.Schema({
    name: {type: String, required: true}, // field 1
    age: {type: Number, required: true}   // field 2
}, {strict:true})

// Strict has three values:
// strict:true => it is default and it means it should follow the schema structure when one inserting data (field inside schema and inserted data should be same)
// strict:false => it means it is not necessarily follow all schema fields
// strict:"throw" => it means an error will be thrown if there any


// Note:
// Mendatory field which is defined inside schema and if you don't use it, error occurs
// field which is not defined inside schema and if you are trying to insert it, it does not occur error
// but in strict: true mode, if we want to add extra field, extra field will be rejected but it does not occur error


// Create Model
const User = mongoose.model('User', userSchema);

// connect to mongodb
mongoose.connect(url).then(()=> {

    console.log('Connected');
    main();
});


// Define the main function
async function main(){

    try{

        // Create a new user
        const newUser = new User({name: "John Doe", age: 30, gender:'M'});

        // insert 
        const res = await newUser.save();
        console.log('new user created: ' + res);


        // Find user by name
        const foundUser = await User.findOne({name:'John Doe'});
        console.log("found User: "+ foundUser);


        // Update user's age
        foundUser.age = 31;
        const res1 = await foundUser.save();
        console.log("Updated User: " + res1);
        
    }
    catch(error){
        console.log(error);
    }
    finally{

        await mongoose.disconnect();
        console.log('disconnected');
    }
}