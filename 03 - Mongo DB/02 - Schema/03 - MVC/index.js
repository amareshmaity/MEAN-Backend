const express = require("express");                  // import express
const {connectMongoDB} = require("./connection");   // import connection


// middleware
const {logReqRes} = require("./Middlewares/middleware");    // import middleware function


// import user router
const userRouter = require("./Routes/user")


const app = express();  // create app
const PORT = 8000;      // create port


// Connection
connectMongoDB("mongodb://127.0.0.1:27017/Mini_APP")
.then(() => console.log("MongoDB Connected"))           // if connected successfully
.catch(err => console.log("Mongo Error : ", err));      // if occurs any error



// Middleware - plugin
app.use(express.urlencoded({ extended: false}));

// call the middleware function to create logs
app.use(logReqRes("log.txt"));


// Routes
app.use("/api/users", userRouter); 
// if any request comes in "/api/users", go to userRouter
// At first Express match the incoming request with "/api/users" and it gives remaing path after "/users" (in "api/users/id" it gives "/id") to userRouter

// listen the port
app.listen(PORT, ()=>console.log(`Server started at Port ${PORT}`));


