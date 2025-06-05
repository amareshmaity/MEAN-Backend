// imports
const User = require("../models/user");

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



    // redirect to home page
    return res.render("home", {
        message: "Login Successful",
    });  
}

module.exports = {
    handleUserSignup,
    handleUserLogin
}