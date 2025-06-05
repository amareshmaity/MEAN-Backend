// import
const {getUser} = require("../service/auth");


// function to make availabe the URL shortner service for loggedin users only
async function restrictToLoggedinUserOnly(req, res, next){

    // take userId
    const userUid = req.cookies?.uid;  // ? is for undefined values

   

    // if user has no userId
    if(!userUid) return res.redirect("/login");

    // get user
    const user = getUser(userUid);

    // if user has no userId
    if(!user) return res.redirect("/login");


    // if everything is ok
    req.user = user;
    next();
}


// Closure: Checking the authentication but not necessary that it is authenticate
async function checkAuth(req, res, next){

    // take userId
    const userUid = req.cookies?.uid;  // ? is for undefined values

    console.log(userUid);

    // get user
    const user = getUser(userUid);
    console.log(user);

    // if everything is ok
    req.user = user;
    next();
}

module.exports = {restrictToLoggedinUserOnly, checkAuth,}