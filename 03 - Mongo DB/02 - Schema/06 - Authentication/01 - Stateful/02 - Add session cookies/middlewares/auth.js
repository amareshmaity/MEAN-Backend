// imports
const { getUser } = require("../services/auth");

// function to make home page available automatically to logged in users only
async function checkAuth(req, res, next){

    // take userId
    const userUid = req.cookies?.uid; // ? is for undefined values
    //const userUid = "6786f1d1-08de-4eb2-8c63-e91bc6571c16"; // ? is for undefined values
    console.log(userUid);

    // if user has no userId (no cookies)
    //if(!userUid) return res.redirect("/login");

    // get user
    const user = getUser(userUid);
    console.log(user);
    // if no user for a userId in cookies
    //if(!user) return res.redirect('/login');



    // if everything is ok
    req.user = user;
    next();
}


module.exports = { checkAuth };