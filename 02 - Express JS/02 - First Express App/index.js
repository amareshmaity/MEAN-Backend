// import express module
const express = require('express'); 


// Initialize express app
const app = express(); 

// Define a port
const PORT = 3000; 

// listen the request
app.listen(PORT, (error) =>{ 
    if(!error) 
        console.log("Server is Successfully Running,  and App is listening on port "+ PORT) 
    else 
        console.log("Error occurred, server can't start", error); 
    } 
); 


/*
Explanation:
------------
O app.listen(PORT, ...): This line is the core part. It calls the listen method on the Express application object (app).

O PORT: This is a variable that should hold the port number where the server will listen for incoming requests. It's typically defined elsewhere in your code or retrieved from an environment variable.

O (error) => { ... }: This is a callback function that gets executed once the server attempts to start listening on the specified port.

*/