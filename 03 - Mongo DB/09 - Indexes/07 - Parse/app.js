const { MongoClient } = require('mongodb');
const url = "mongodb://127.0.0.1:27017/Indexes";
const client = new MongoClient(url);


client.connect().then(()=>{

    // Fetch database(Indexes)
    const db = client.db('Indexes');

    // create new collection users
    const users = db.collection('users');


    // create index
    users.createIndex({hobbies: 1}, {sparse: true}) //make age as index for the user which have status active=true (it creates partial index)
    .then(()=>{
        console.log("index created");
       users.find({hobbies: {$exists: true}}).explain("executionStats").then(res => console.log(res))
    }).catch(err => console.error(err));

});

  

