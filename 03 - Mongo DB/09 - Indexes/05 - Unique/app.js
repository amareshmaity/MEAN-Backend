const { MongoClient } = require('mongodb');
const url = "mongodb://127.0.0.1:27017/Indexes";
const client = new MongoClient(url);


client.connect().then(()=>{

    // Fetch database(Indexes)
    const db = client.db('Indexes');

    // create new collection users
    const users = db.collection('users');


    // create index
    users.createIndex({email: 1, name: 1}, {unique: true}) // make specified unique (you cannot insert those field having same value)
    .then(()=>{
        console.log("index created");
        users.insertOne({name: 'Alkane1', email: 'alkane1@gmail.com'}).then(()=>console.log('inserted')).catch(err=>console.log(err))
    }).catch(err => console.error(err));

});

  

