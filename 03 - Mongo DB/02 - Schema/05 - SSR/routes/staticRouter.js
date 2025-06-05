
/*
    Static Router:
    --------------
    A static router in Node.js is a router that serves static files, such as HTML, CSS, and JavaScript files. Static routers are typically used in web applications to serve the static files that make up the user interface.

*/


const express = require("express");
const URL = require("../models/url");

// Instantiate router
const router = express.Router();

// SSR for home page "/"
router.get("/", async (req, res) => {
    const altUrls = await URL.find({});

    //return res.render('home');          // return home.ejs as response

    // you can sent data during rendering of ejs file   
    return res.render("home", {

        // pass extra data with urls
        urls: altUrls,  // use urls variables in home.ejs
    });
    

});


// exports
module.exports = router;