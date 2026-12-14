# First MongoDB Project

A Node.js project that connects to MongoDB using the official MongoDB driver and demonstrates basic CRUD operations.

## Prerequisites

- Node.js installed
- MongoDB installed and running locally, or a MongoDB Atlas connection URI

## Setup

```bash
mkdir first-mongodb-project
cd first-mongodb-project
npm init -y
npm install mongodb
```

## Run

The example script is at `first-mongodb-project/app.js`. From that project directory, run:

```bash
node app.js
```

By default, it connects to `mongodb://localhost:27017` and uses the `myDB2` database and `myCollection` collection. Ensure the MongoDB server is running before starting the script.

## Operations Demonstrated

The script connects to MongoDB, inserts a document, finds it, updates it, deletes it, and closes the connection.
