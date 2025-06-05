const { MongoClient } = require('mongodb');
const url = "mongodb://127.0.0.1:27017/Indexes";
const client = new MongoClient(url);

// create function for connection
async function connect(){
    await client.connect();
}


// call to connect function
connect();



// Fetch database(Indexes)
const db = client.db('Indexes');


// create text index
db.collection('books').createIndex({title:"text"})
.then((res)=> {
    console.log('Text index created')

    // find the data with text index (pride)
    db.collection('books').find({$text: {$search: 'Pride'}}).toArray().then(data => console.log(data))
})
  

