// import express
const express = require("express");

// get user data
const users = require("./MOCK_DATA.json");

// create app
const app = express();

// create port
const PORT = 8000;



// Define Routes
// Return html data (this is for web aplication only)
app.get("/users", (req, res) => {

    const html = `
    <ul>
        ${users.map(user => `<li>${user.first_name}</li>`).join("")}
    </ul>
    `
    res.send(html);
});



// REST API Start here
// Return json data (this is for cross application: web, mobile app, ios, smart devices, etc)
app.get("/api/users", (req, res) => {
    return res.json(users);
});



// Dynamic routes (to get data based upon user id: http://localhost:8000/api/users/3)
app.get("/api/users/:id", (req, res) => {
     
    const id = Number(req.params.id); // id from request url

    // find user from users based upon id
    const user = users.find((user) => user.id === id);

    // Return the found user to client as response
    return res.json(user);
});



// POST Request: We cannot do the post request with browser (because browser only supports get request)
// Here we just create routes for post request
app.post("api/users", (req, res) => {
    // TODO: Create new user
    return res.json({ Status: "pending"});
});


//patch
app.patch("api/users/:id", (req, res) => {
    // TODO: Edit the user with id
    return res.json({ Status: "pending"});
});

//delete
app.delete("api/users/:id", (req, res) => {
    // TODO: Delete the user with id
    return res.json({ Status: "pending"});
});



/*

// Merge all the methods together
// Benefits: If we edit "api/users/:id" in future, it will update for all methods(get, patch, delete, etc) at a time
app.route("api/users/:id").get((req, res) => {
     
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.json(user);
})
.patch((req, res) => {
    // TODO: Edit the user with id
    return res.json({ Status: "pending"});
})
.delete((req, res) => {
    // TODO: Delete the user with id
    return res.json({ Status: "pending"});
});

*/



// listen the port
app.listen(PORT, ()=>console.log(`Server started at Port ${PORT}`));


