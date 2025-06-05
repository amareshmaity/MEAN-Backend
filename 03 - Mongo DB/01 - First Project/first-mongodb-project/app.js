// import mongoclient
const { MongoClient } = require("mongodb");

// url of the server (here i use local)
const url = "mongodb://localhost:27017"; // this is default for local
// const url = "mongodb+srv://amareshmaity2002:X37tl4hLW7O8T86T@cluster0.895a8ev.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"; // this is default for atlas

// give database name - with which you want to connect your app
const dbName = "myDB2";

// create a new MongoClient
const client = new MongoClient(url);

// create a asyncronous function
async function main() {
  try {
    // connect to MongoDB server
    //.connect returns a promise
    // here await is necessary for connection
    await client.connect();
    console.log("connected to Mongodb");

    // Access the database
    const db = client.db(dbName);

    //Perform some operations
    const collection = db.collection("myCollection");

    // Insert a document
    const insertResult = await collection.insertOne({
      name: "John Doe",
      age: 30,
      address: "123 Main St",
    });
    console.log("Inserted document: " + insertResult.insertedId);

    // find a document (all methods return promises that's why we are using await)
    const findResult = await collection.findOne({ name: "John Doe" });
    console.log("Found document: " + findResult.name);


    
    // Update the document
    const updateResult = await collection.updateOne(
      { name: "John Doe" },
      { $set: { age: 31 } }
    );
    console.log("Updated document count: " + updateResult.modifiedCount);


    // delete a document
    const deletedDocument = await collection.deleteOne({name: 'John Doe'});
    console.log("deleted document count" + deletedDocument.deletedCount);




  } catch (err) {
    console.log(err);
  } finally {
    // close the connection
    await client.close();
  }
}

// call the function
main().catch(console.error);
