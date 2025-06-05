/*
    Static Router:
    --------------
    A static router in Node.js is a router that serves static files, such as HTML, CSS, and JavaScript files. Static routers are typically used in web applications to serve the static files that make up the user interface.

*/



// import modules
const express = require("express");

// router
const router = express.Router();


// Define routing for home page rendering
router.get("/", async (req, res) => {
    
    if(!req.user) return res.redirect('/login');

    // render the homepage as response
    //return res.status(200).redirect("login");

    // return home page
    return res.render("home");
});


// sign up page rendering
router.get("/signup", (req, res) => {

    //render the signup page
    return res.status(200).render("signup");
});

// get request for login page
router.get("/login", (req, res) => {
    return res.render("login"); //render the login.ejs
});

module.exports = router;