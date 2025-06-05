// import mongoclient
const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017"; // this is default for local

// give database name - with which you want to connect your app
const dbName = "Database_Tutorial";


// create a new MongoClient
const client = new MongoClient(url);


// create function
async function main(){

    try{
        await client.connect();
        console.log("Connected to Mongodb");

        //access database
        const db = client.db(dbName);

        // create collection
        const collection = db.collection("myCollection");

        // insert a document
        const insertDoc = await collection.insertOne({
            name: 'John',
            age: 30,
            address: "123 Main St"
        });

        // print the insert Document
        console.log('Inserted Document : ' + insertDoc);
    }
    catch(error){
        console.log(error);
    }
    finally{
        await client.close();
    }
}

// function call
main();