// import express
const express = require("express");

// import fs module
const fs = require("fs");

// import mongoose
const mongoose = require("mongoose");




// create app
const app = express();

// create port
const PORT = 8000;


// Connection with database
mongoose.connect("mongodb://127.0.0.1:27017/Mini_APP")  // return promises
.then(() => console.log("MongoDB Connected"))           // if connected successfully
.catch(err => console.log("Mongo Error : ", err));      // if occurs any error

// Schema: Structure of the user data (blueprint of ODM)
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
// Compile into a Model (links to the "users" collection)
const User = mongoose.model("user", userSchema); // user is the name of model (this will be our database collection name "users" automatically)



// Define custom middleware
// Middleware 1: Create logs with middleware
app.use((req, res, next) => {
    console.log("Hello from middleware 1");

    // logs file
    fs.appendFile("log.txt", `\n${Date.now()}: ${req.ip}: ${req.method}: ${req.path}`, (err, data) => {
        next(); //call to next middleware
    });
});





// REST API Start here

// Send response as HTML (request it from a browser)
app.get("/users", async(req, res) => {

    // find users from database via User model
    const allDBUsers = await User.find({});
    const html = `
    <ul>
        ${allDBUsers.map(user => `<li>${user.firstName} - ${user.email}</li>`).join("")}
    </ul>
    `
    res.send(html);
});



// get request
app.get("/api/users", async(req, res) => {

    // find users from database via User model
    const allDBUsers = await User.find({});

    // Return user json data if http status code is 200 (success)
    return res.status(200).json(allDBUsers); 
});




// Middleware - plugin
app.use(express.urlencoded({ extended: false}));



// POST Request: 
app.post("/api/users", async(req, res) => {

    const body = req.body;

    // Starus 400: bad request
    // if there is missing content inside req.body
    if(!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title){
        return res.status(400).json({'Msg': "All fields are required..."});
    }

    
    // create object of incoming user data
    const userData = await User.create({
        firstName: body.first_name,
        lastName: body.last_name,
        email: body.email,
        gender: body.gender,
        jobTitle: body.job_title

    });

    console.log("Inserted data : ", userData);

    // Succes status 201
    return res.status(201).json({msg: "Success"});
    
});




// Dynamic routes (to get data based upon user id: http://localhost:8000/api/users/copy_id_from_database)
app.route("/api/users/:id")
.get(async(req, res) => {
     
    // find user from database based upon id
    const user = await User.findById(req.params.id);

    // Status 404: if particular user is not found
    if(!user) return res.status(404).json({error: "User not found"});

    // Return the found user to client as response
    return res.json(user);
})
.patch(async (req, res) => {
    
    // update lastname of particular id
    //await User.findByIdAndUpdate(req.params.id, {lastName: "Changed"});
    await User.findByIdAndUpdate(req.params.id, {lastName: req.body.last_name});
    return res.json({status: "Success"});
})
.delete(async (req, res) => {
    // TODO: Delete the user with id
    await User.findByIdAndDelete(req.params.id)
    return res.json({ Status: "Success"});
});



// listen the port
app.listen(PORT, ()=>console.log(`Server started at Port ${PORT}`));


