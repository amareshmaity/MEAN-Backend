// import express
const express = require("express");


// import controllers for routers
const {handleGetAllUsers, handleGetUserById, handleUpdateUserById, handleDeleteUserById, handleCreateNewUser} = require("../Controllers/user")

// Make Router
// When you create routing into separate file, you need router 
const router = express.Router();





// REST API Start here

// As here app is not available we use router.get
// get request => get all user for "/"
// post request => post new user for "/"
router.route("/")
.get(handleGetAllUsers)
.post(handleCreateNewUser);


// Dynamic routes (to get data based upon user id: http://localhost:8000/copy_id_from_database)
router.route("/:id")
.get(handleGetUserById)
.patch(handleUpdateUserById)
.delete(handleDeleteUserById);


// exports router
module.exports = router;

