
// import modules
const express = require("express");
const {handleUserSignup, handleUserLogin} = require("../controllers/user");

// instantiate router
const router = express.Router();


// signup router
router.post('/', handleUserSignup);

// login router
router.post('/login', handleUserLogin);

module.exports = router;