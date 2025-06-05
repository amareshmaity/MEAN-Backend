const mongoose = require('mongoose');
const userSchema = require('./user_schema')

const User = mongoose.model('User', userSchema);
mongoose.connect('mongodb://127.0.0.1:27017/Query_Operator').then(()=>{
    console.log('Connected')
}).catch();


// insert user
async function insertUser(){
    const users = [
        {name: 'Alkane', age:20, email:'alkane@gmail.com', active:true, hobbies:['reading']},
        {name: 'Alkane2', age:32, email:'alkane2@gmail.com', active:true, hobbies:['swimming']},
        {name: 'Alkane3', age:25, email:'alkane3@pass.com', active:false, hobbies:['reading']},
        {name: 'Alkane4', age:22, email:'alkane4@gmail.com', active:true, hobbies:['reading']},
    ];

    await User.insertMany(users);
}


// function to search data
// Query function
function searchUser(){
    User.find()
    .where('age').gte(18).lte(30)
    .where('email').regex(/@gmail\.com$/i)
    .where('active').equals(true)
    .where('hobbies').in(['reading', 'swimming'])
    .sort('-age') // this return the result in ascending order based on age
    .select('name') // select only name (it returns only name)
    .limit(10) // limit the number of records
    .then(user => console.log(user))
}


// Query operators (this is same as searchUser function- here instead of where we have used query operator)
function searchUser1(){
    User.find({
        $and:[
            {active:true},
            {age: {$gte:18, $lte:30}},
            {email: {$regex: /@gmail\.com$/, $options:'i'}},
            {hobbies: {$in: ['reading', 'swimming']}}
        ]
    }).select('name age').sort('-age').limit(2)
    .then(users => console.log(users))
}


// use or
function searchUser2(){
    User.find({
        $or: [
            {active: false},
            {age: {$gte:18, $lte:30}}
        ],
        $nor: [
            {email: {$regex: /@gmail\.com$/, $options:'i'}} //match the email which is not follow this regex pattern(@gmail.com)
        ],
        $and: [
            {hobbies: {$exists: true}} // if hobbies exist
        ]
    }).select('name age')
    .then(users => console.log(users))
}

// call to insert data
//insertUser();

// search the user
//searchUser();

// search the user
//searchUser1();

// search the user
searchUser2();