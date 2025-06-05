const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');


// import connectionstring from db.js
const dbConnection = require('../Database/db');
// connect the mongodb server
const mongoose = require('mongoose');


// connect api (import router from Routes/UserAPI.js)
const userRoutes = require('./Routes/userAPI');


// create express app
const app = express();

// use cors and bodyparser
app.use(cors());
app.use(bodyParser.json());


// connect mongodb and start the server
mongoose.connect(dbConnection)
.then( () => {
    console.log('Connected to MongoDB');

    // use api
    app.use('/api', userRoutes);
    /* '/api': This is the path being specified for the middleware. It defines a prefix that will be applied to all the routes (api/users, etc) defined within the userRoutes argument. Any incoming request URL that starts with /api will be handled by this middleware. */
    // it creates request path: http://localhost:3000/api



    // start the node js server (this is for express app) - this is the server which makes request to mongodb server
    app.listen(3000, ()=>{
        console.log('server started at port 3000');
    })
});