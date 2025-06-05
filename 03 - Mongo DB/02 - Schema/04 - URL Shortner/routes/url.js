const express = require("express");

// import handleGenerateNewShortURL
const {handleGenerateNewShortURL, handleGetAnalytics} = require("../controlers/url.js");

// Instantiate router
const router = express.Router();

// post router
router.post("/", handleGenerateNewShortURL);

// get analytics
router.get("/analytics/:shortId", handleGetAnalytics);


// exports
module.exports = router;