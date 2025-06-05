/*

    HTTP Status Codes:
    ------------------
    HTTP response status codes indicate whether a specific HTTP request has been successfully completed. 
    

    Responses are grouped in five classes:

        > Informational responses (100 – 199)
        > Successful responses (200 – 299)
        > Redirection messages (300 – 399) : example - redirect to the payment page
        > Client error responses (400 – 499)
        > Server error responses (500 – 599)


    Resources: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status

*/



// import express
const express = require("express");

// import fs
const fs = require("fs");

// get user data
const users = require("./MOCK_DATA.json");
const { error } = require("console");

// create app
const app = express();

// create port
const PORT = 8000;



// REST API Start here
// get request
app.get("/api/users", (req, res) => {

    // Return user json data if http status code is 200 (success)
    return res.status(200).json(users); 
});



// Dynamic routes (to get data based upon user id: http://localhost:8000/api/users/3)
app.get("/api/users/:id", (req, res) => {
     
    const id = Number(req.params.id); // id from request url

    // find user from users based upon id
    const user = users.find((user) => user.id === id);

    // status 500: internal server error : any mistakes in server, here user[0]
    //const user = users.find((user) => user[0].id === id);

    // Status 404: if particular user is not found
    if(!user) return res.status(404).json({error: "User not found"});

    // Return the found user to client as response
    return res.json(user);
});


// Middleware - plugin
app.use(express.urlencoded({ extended: false}));



// POST Request: 
app.post("/api/users", (req, res) => {

    const body = req.body;

    // Starus 400: bad request
    // if there is missing content inside req.body
    if(!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title){
        return res.status(400).json({'Msg': "All fields are required..."});
    }
    users.push({id: users.length+1, ...body});
    
    // rewrite fs module
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data)=>{

        // rewrite the json file if status code is 201 (this status code is for success and create)
        return res.status(201).json({ Status: "success", id: users.length});
    });
    
});



// listen the port
app.listen(PORT, ()=>console.log(`Server started at Port ${PORT}`));


