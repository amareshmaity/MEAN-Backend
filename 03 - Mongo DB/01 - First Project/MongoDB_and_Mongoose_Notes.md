# MongoDB and Mongoose Notes

![alt text](mongodb-vs-mongoose.png)

## MongoDB in a Node.js application

MongoDB is a **document database**. It stores data as **BSON documents**, a binary representation of JSON-like values. Documents are grouped into collections, and collections belong to databases.

```text
MongoDB deployment → database → collection → document
```

Example document:

```js
{
  name: "Asha",
  age: 28,
  skills: ["Node.js", "MongoDB"]
}
```

Documents in one collection can have different fields. MongoDB also supports validation rules, indexes, transactions, aggregation, and access control, so flexible documents can still be stored and queried reliably.

<br/>

## Connecting from Node.js

The official `mongodb` package is MongoDB's Node.js driver. It gives an application direct access to databases, collections, and documents through MongoDB operations.

```bash
npm install mongodb
```

```js
const { MongoClient } = require("mongodb");

const client = new MongoClient("mongodb://127.0.0.1:27017");

async function main() {
  try {
    await client.connect();
    const db = client.db("myDB");
    const users = db.collection("users");

    const result = await users.insertOne({ name: "Asha", age: 28 });
    const user = await users.findOne({ _id: result.insertedId });
    console.log(user);
  } finally {
    await client.close();
  }
}

main().catch(console.error);
```

The driver is a good fit when you want **direct control over MongoDB commands**, prefer to define your own data rules, or need access to the full driver API. The project in `first-mongodb-project` demonstrates this approach.

<br/>

## Mongoose

Mongoose is an **Object Data Modeling** (ODM) library for Node.js. It uses the **MongoDB Node.js driver underneath and adds a model-based layer** for describing application data and working with it.

```bash
npm install mongoose
```

Main building blocks:

- **Schema:** describes fields, types, defaults, validation, and other behavior for documents.
- **Model:** a class created from a schema. It provides methods for creating, finding, updating, and deleting documents in a collection.
- **Document:** an instance of a model, with schema-aware behavior such as validation and document methods.

```js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, min: 0 },
  skills: [String]
});

const User = mongoose.model("User", userSchema);

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/myDB");
  try {
    const user = await User.create({ name: "Asha", age: 28 });
    const found = await User.findById(user._id);
    console.log(found);
  } finally {
    await mongoose.disconnect();
  }
}

main().catch(console.error);
```

Mongoose is useful when an application benefits from a shared schema, built-in validation, model methods, middleware (hooks), and a consistent way to represent its data. It can make common application patterns easier to organize.

<br/>

## MongoDB, the driver, and Mongoose

| Term | What it is | Main purpose |
| --- | --- | --- |
| MongoDB | A database system and server | Stores, indexes, and queries application data |
| MongoDB Node.js driver | Official Node.js client library | Connects Node.js code to MongoDB and exposes database operations |
| Mongoose | ODM library built on the driver | Adds schemas, models, validation, and document-oriented application features |

MongoDB is the database. The driver and Mongoose are choices for how Node.js code communicates with that database. Mongoose does not replace MongoDB, and it does not remove the need to understand MongoDB queries and data design.

<br/>

## Choosing an approach

| Choose the official driver when… | Choose Mongoose when… |
| --- | --- |
| You want direct access to collections and driver features. | You want schemas and model-centered application code. |
| Your data shape is intentionally flexible or varies widely. | Consistent fields and application-level validation are helpful. |
| You prefer fewer abstraction layers. | Middleware, defaults, and reusable model methods fit the project. |

Both approaches can build reliable applications. Pick the one that suits the project's data rules and preferred style; they can also be used together carefully when a specific need calls for it.

<br/>

## Helpful details

- MongoDB creates a database or collection when data is first written; creating a name in application code alone does not necessarily persist it.
- MongoDB documents have an `_id` field. MongoDB generates an `ObjectId` when one is not supplied.
- Mongoose model names are commonly singular and capitalized, such as `User`; Mongoose normally maps them to a plural, lowercase collection name such as `users`. A collection name can be set explicitly.
- Mongoose schema validation runs for document validation and saves. Update operations may need `runValidators: true` when update validators are desired.
- Mongoose's `strict` schema option controls how fields outside the schema are handled by Mongoose. It does not change MongoDB's underlying document format or enforce a database-wide schema.
- Always await connection and database operations, handle errors, and close connections when a short-lived script finishes. Long-running servers generally keep a connection pool open for reuse.
- Keep credentials in environment variables or a private configuration store. Do not commit database passwords or private connection strings.

<br/>

## Quick recap

MongoDB stores **flexible BSON documents**. The official driver **offers direct database access**.

Mongoose **builds on that driver and adds schemas and models** that help organize application data. Understanding the database concepts makes either option easier to use well.
