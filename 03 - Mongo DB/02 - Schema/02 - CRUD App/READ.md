# MongoDB CRUD App

## Objective

Before deep into dive we revise some important terminology.

## Promises:

In MongoDB, promises aren't a special database feature—they're **standard JavaScript Promise objects** returned by asynchronous driver and ODM methods (like queries, inserts, updates, and connections) to report whether an operation succeeded or failed.

A **JavaScript Promise** is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.

Think of it like a receipt or an "IOU": when you request data from an API or read a file, JavaScript gives you a Promise immediately so your app doesn't freeze while waiting for the slow task to finish. Later, that Promise will deliver either the data you asked for or an error.

## How they work in MongoDB:

A promise **wraps work that hasn't finished yet** (such as a network round trip to your cluster) and moves through three states:

*  **Pending**: The query or connection is still running.

*  **Fulfilled**: The operation finished and resolved with a result.
*  **Rejected**: The operation threw an error or failed.

Instead of nesting callbacks, you handle those outcomes with `.then() / .catch() or async/await with try/catch`.

## ODM:

ODM stands for **Object Document Mapper (or Object Document Modeling)**, a library that translates data between objects in your application code and documents in a NoSQL database like MongoDB. 

Instead of writing raw database commands, you interact with your database using familiar object-oriented methods in languages like JavaScript or Python.

For an example, 

`mongoose.model("user", userSchema)` compiles a schema blueprint into a Model class—the object you actually use to create, query, update, and delete documents in MongoDB.

## What it does:


* **Compiles the blueprint:** Takes userSchema (rules for fields, types, and defaults) and turns it into a usable JavaScript constructor class.

* **Maps to a collection:** Automatically links that model to a lowercase, pluralized collection in MongoDB ("user" maps to the users collection).

* **Attaches database methods:** Gives you built-in CRUD methods like User.find(), User.create(), User.findByIdAndUpdate(), and User.deleteOne().

## Why it is used

* MongoDB is schemaless by default. Without a model, MongoDB accepts any shape of JSON document; mongoose.model() enforces structure, validation, and data types before data reaches the database.

* Connects to the Promises workflow. Model methods return promises (or thenables), letting you use await User.find() instead of managing raw database cursors manually.

* Enables reusable logic. Models support custom methods, middleware hooks (like hashing a password before .save()), and virtual properties in one central place.


## What to do?

O Create schema
O Create model from schema
O Using model perform CRUD operation

## Data and Tools

- **Data:** `MOCK_DATA.json` (user data from the Express tutorial)
- **Runtime:** Node.js
- **Web framework:** Express
- **ODM:** Mongoose
- **Development server:** Nodemon

## What You'll Learn

1. Define a Mongoose schema for user data.
2. Create a model from the schema.
3. Use the model to create, read, update, and delete records.

## Setup

1. Start MongoDB. For the original Windows setup, run:

   ```text
   C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe
   ```

2. From this app's directory, install its dependencies:

   ```bash
   npm install
   ```

   The dependencies are Express, Mongoose, and Nodemon.

## Run the App

```bash
npm start
```

The app listens on port `8000` and connects to the local `Mini_APP` database at `mongodb://127.0.0.1:27017/Mini_APP`.

## CRUD Routes

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/users` | Display users as HTML |
| `GET` | `/api/users` | List all users as JSON |
| `POST` | `/api/users` | Create a user |
| `GET` | `/api/users/:id` | Get a user by ID |
| `PATCH` | `/api/users/:id` | Update a user's last name |
| `DELETE` | `/api/users/:id` | Delete a user |

POST requests expect URL-encoded fields: `first_name`, `last_name`, `email`, `gender`, and `job_title`.
