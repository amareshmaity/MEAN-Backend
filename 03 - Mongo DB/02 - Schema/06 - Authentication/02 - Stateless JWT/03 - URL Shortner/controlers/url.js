//import nano id
const shortid = require('shortid');
const URL = require('../models/url');

// Function to generate short url
async function handleGenerateNewShortURL(req, res){

    // validation
    const body = req.body;
    if(!body.url) return res.status(400).json({error: "URL is required"});

    // create short id
    const shortID = shortid(); // id of 8 characters

    // create object from URL model
    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [],
        createdBy: req.user._id,  // this req.user comes from auth.js middleware "req.user = user";
    });

    // return json data
    //return res.status(200).json({ status: "success", "Generated Short id": shortID});

    // return ssr data (html)
    return res.render('home', {
        id: shortID,
    });
}



// exports
module.exports = {
    handleGenerateNewShortURL,
};