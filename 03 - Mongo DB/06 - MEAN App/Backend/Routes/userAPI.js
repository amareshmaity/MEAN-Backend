const express = require('express');
const router = express.Router(); //create router from express

const mongoose = require('mongoose');


// import userSchema
const userSchema = require('../../Database/Schema/User');
// create model
const User = mongoose.model('User', userSchema);

// Crate Request URL:- http://localhost:3000/api/users
router.get('/users', async(req, res)=>{

    try{
        const users = await User.find(); // find all the records
    
        res.status(200).json(users); // if status 200, send json data of users

    }
    catch(err){
        console.log(err);
        res.status(500).send("server Error"); // if status 500, send server error
    }


});


// receive user data that is coming from angular form(signup.component.ts) and Save new user to data base 
router.post('/signup', async(req, res)=>{

    let newUser = new User(req.body);

    // print the new user data to console
    console.log(req.body);

    try{

        await newUser.save(); // save the user details
        console.log('new user created');
        res.status(200).json({message: ' New user created'}); // send json message
    }
    catch(error){
        
        // create custom validation error
        if(error.name === 'ValidationError'){
            const errors = {};
            for(let field in error.errors){
                errors[field] = error.errors[field].message;
            }

            res.status(400).json(errors)
        }
    }
});



// user log in
router.post('/login', async(req, res)=>{
   try{
        let {email, password} = req.body;
        let user = await User.findOne({email:email}); // find user by email
        if(!user){
            return res.status(404).send({error:'Email does not exist'});
        }

        user = await User.findOne({email:email, password:password});
        if(!user){
            return res.status(401).send({error:'Login Failed'});
        }

        res.status(200).send({message: "Log in successful"});
    }
    catch(error){
        console.log(error);
        res.status(500).send('Server Error!');
    }
})

// export router
module.exports = router;