// uuid
const { v4: uuidv4 } = require('uuid');

const User = require("../models/user");

const {setUser} = require("../service/auth")

// handle signup router
async function handleUserSignup(req, res){
    const {name, email, password} = req.body;

    // Create user (taking data from sign up form)
    await User.create({
        name,
        email,
        password,
    });

    // return the response
    //return res.render("home");  // send the response to home page

    return res.redirect("/");  // redirect to home page
}


// handle signin router
async function handleUserLogin(req, res){
    const {email, password} = req.body;

    // find user from database
    const user = await User.findOne({email, password});

    // if no user
    if(!user) return res.render("login", {
        error: "Invalid Username or Password",
    });
    

    // make session id
    const sessionId = uuidv4();
    setUser(sessionId, user);       // set the session id with user
    res.cookie("uid", sessionId);   // set cookie

    // if no error
    return res.redirect("/");  // redirect to home page
}

module.exports = {
    handleUserSignup,
    handleUserLogin
}