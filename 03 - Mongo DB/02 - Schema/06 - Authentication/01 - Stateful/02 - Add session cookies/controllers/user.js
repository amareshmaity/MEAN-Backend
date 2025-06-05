// imports
const { v4: uuidv4 } = require('uuid');


const User = require("../models/user");
const { setUser } = require("../services/auth");

// handle signup router
async function handleUserSignup(req, res){

    // destructure req.body information from signup form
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



// handle login router
async function handleUserLogin(req, res){

    // destructure req.body information from signup form
    const {email, password} = req.body;
    //console.log(email);

    // find user from database
    const user = await User.findOne({email, password});

    //console.log(user);

    // If no user
    if(!user) return res.render("login", {
        error: "Invalid username or password"
    });


    // if user
    // make a session cookies
    const sessionId = uuidv4(); // create unique session id
    setUser(sessionId, user);   // call the setUser function to map user with sessionId
    
    res.cookie("uid", sessionId);
    // "Login session cookie" is name of cookie
    //  The value of the cookie will be the sessionId string. This value will be stored in the cookie and sent to the user's browser.

    // redirect to home page
    return res.render("home", {
        message: "Login Successful",
    });  
}

module.exports = {
    handleUserSignup,
    handleUserLogin
}