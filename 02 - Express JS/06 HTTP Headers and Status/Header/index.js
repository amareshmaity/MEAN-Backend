/*
    HTTP Header:
    ------------
    O HTTP headers are an important part of the API request and response as they represent the meta-data associated with the API request and response.
    O Headers carry information for the request and response body.
    O It contains the extra information about http request and response.

    

    Build in headers in api:  https://developer.mozilla.org/en-US/docs/Web/API/Headers

*/



// import express
const express = require("express");

// get user data
const users = require("./MOCK_DATA.json");

// create app
const app = express();

// create port
const PORT = 8000;



// REST API Start here
// get request
app.get("/api/users", (req, res) => {

    // print request header
    console.log(req.headers);

    // create custom header (Response Header)
    // Always add X to custom header (It is not necessary but good practice)
    res.setHeader("X-MyName", "Amaresh Maity");

    return res.json(users);
});



// listen the port
app.listen(PORT, ()=>console.log(`Server started at Port ${PORT}`));


