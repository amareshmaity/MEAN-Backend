const express = require("express");
const {handleUserSignup, handleUserLogin} = require("../controlers/user");
const router = express.Router();

// Sign up router
router.post("/", handleUserSignup);

// Log in router
router.post("/login", handleUserLogin);

module.exports = router;