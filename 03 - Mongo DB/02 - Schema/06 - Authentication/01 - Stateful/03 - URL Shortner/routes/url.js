const express = require("express");

// import handleGenerateNewShortURL
const {handleGenerateNewShortURL,} = require("../controlers/url.js");

// Instantiate router
const router = express.Router();

// post router
router.post("/", handleGenerateNewShortURL);


// exports
module.exports = router;