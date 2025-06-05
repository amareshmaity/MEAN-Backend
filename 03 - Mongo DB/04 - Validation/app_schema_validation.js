const mongoose = require('mongoose');

// use User from user validation schema
const User = require('./Schema/user');

// url 
const url = 'mongodb://127.0.0.1:27017/Schema_validation';

// create funciton
async function run(){
    try{

        await mongoose.connect(url);
        console.log('Connected');

        // create user object
        let newUser = new User({
            name: 'Amaresh',
            age:'',
            email:'amareshmaity @gmail.com'
        });

        // Save the user
        await newUser.save();
        console.log('New use created');
    }
    catch(err){
        
        // customize the error (optional) : print the error separately for separate fields
        if(err.name='ValidationError'){
            for(field in err.errors){
                console.log(`${field}: ${err.errors[field].message}`)
            }
        }

        // print error together
        console.log("Error : "+ err);
    }
    finally{
        mongoose.disconnect();
        console.log('disconnected');
    }
}

// call the function
run().catch(console.error);

// If data is not valid, promises will be rejected and error is caught by the catch block
// If data is valid, promises will be resolved and data will be stored in the database