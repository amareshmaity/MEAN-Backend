const { MongoClient } = require('mongodb');
const url = "mongodb://127.0.0.1:27017/Indexes";
const client = new MongoClient(url);


client.connect().then(()=>{

    // Fetch database(Indexes)
    const db = client.db('Indexes');

    // create new collection users
    const users = db.collection('users');


    // create index
    users.createIndex({"age": 1}, {partialFilterExpression: {status:"active"}}) //make age as index for the user which have status active=true (it creates partial index)
    .then(()=>{
        console.log("index created");
       // users.insertOne({name: 'Alkane2', email: 'alkane2@gmail.com'}).then(()=>console.log('inserted')).catch(err=>console.log(err))
    }).catch(err => console.error(err));

});

  

