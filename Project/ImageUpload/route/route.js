// import modules
const express = require("express");
const { uploadUserImage } = require("../controller/upload");


// instantiate router
const router = express.Router();


// Doctor signup and login 
router.get('/', (req, res) => res.render('index'));
router.post('/upload', uploadUserImage);


module.exports = router;