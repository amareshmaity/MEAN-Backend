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
    });

    return res.status(200).json({ status: "success", "Generated Short id": shortID});
}

// function for analytics
async function handleGetAnalytics(req, res){
    const shortId = req.params.shortId;
    const result = await URL.findOne({shortId});

    return res.json({ totalClicks: result.visitHistory.length, analytics: result.visitHistory})
}

// exports
module.exports = {
    handleGenerateNewShortURL,
    handleGetAnalytics
};