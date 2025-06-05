const { MongoClient } = require('mongodb');
const url = "mongodb://127.0.0.1:27017/Indexes";
const client = new MongoClient(url);


client.connect().then(()=>{

    // Fetch database(Indexes)
    const db = client.db('Indexes');

    // create collection name logs
    const logs = db.collection('logs');

    // insert a new document
    logs.insertOne({
        "created_at": new Date(),
        "message": 'This is a log message'
    }).then(()=>{
        console.log('Record inserted')
    });


    // create index
    logs.createIndex({"created_at": 1}, {expireAfterSeconds: 20})
    .then(()=>{
        console.log("index created");
        logs.find({created_at: {$lt: new Date()}}).explain("executionStats").then(res=>console.log(res))
    }).catch(err => console.error(err));

});

  

