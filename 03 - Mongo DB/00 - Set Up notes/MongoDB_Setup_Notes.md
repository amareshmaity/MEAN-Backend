# MongoDB Setup Notes

This guide covers starting MongoDB, using its shell and tools, and connecting with Compass or Atlas.

https://www.mongodb.com/docs/

<br/>

## MongoDB Basics and First Use

MongoDB is a database that stores information as flexible documents, which look similar to JSON. Documents are grouped into collections, and collections belong to databases. You can run MongoDB on your computer with Community Server or use Atlas, which hosts it online.

| Step                      | What to do                                                                                                                                                                                               |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Download the local server | Open the [MongoDB Community Server download page](https://www.mongodb.com/try/download/community), choose a version, select **Windows** and the **MSI** package, then download it.                       |
| Install                   | Run the downloaded installer and follow the setup wizard. The Complete option installs the server and database tools; Compass may also be selected during setup.                                         |
| Choose how to work        | Use `mongosh` to type database commands, or use MongoDB Compass to browse and manage data with a visual interface. Atlas is an option when you want a hosted database.                                   |
| Start locally             | Start MongoDB Server as described below. Then open `mongosh` and connect to `mongodb://localhost:27017`, or use that address in Compass.                                                                 |
| Try a first command       | In `mongosh`, type `use practiceDB`, then `db.notes.insertOne({ topic: "first steps" })`. MongoDB creates the database and collection when the first document is saved. Use `db.notes.find()` to see it. |

See MongoDB's [Windows installation guide](https://www.mongodb.com/docs/manual/administration/install-community-windows/) for the latest installer details.

<br/>

## Start the MongoDB Server

The MongoDB server (`mongod`) runs the database locally. Start it before connecting with `mongosh`, Compass, or an application.

1. create a database folder `C:\data\db`
2. follow below methods

| Method             | Steps                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------ |
| Open the app       | Run `mongod.exe` from `C:\Program Files\MongoDB\Server\9.0\bin`.                                 |
| Use Command Prompt | Open the `bin` folder above and run `mongod`. Keep the window open while using the local server. |

<br/>

## Use the MongoDB Shell

MongoDB Shell (`mongosh`) is a command-line tool for working directly with databases. Install it from the [MongoDB Shell download page](https://www.mongodb.com/try/download/shell), then open it from Windows command prompt (open cmd then type `mongosh`).

| Command                                     | What it does                                                               |
| ------------------------------------------- | -------------------------------------------------------------------------- |
| `db`                                        | Shows the current database.                                                |
| `show dbs`                                  | Lists databases that contain data.                                         |
| `use <database>`                            | Switches to a database. MongoDB creates it when you first save data there. |
| `show collections`                          | Lists collections in the current database.                                 |
| `db.<collection>.find()`                    | Shows documents in a collection.                                           |
| `db.<collection>.insertOne({ key: value })` | Adds a document and creates the collection if needed.                      |
| `Ctrl + C`                                  | Stops a running command or query.                                          |
| `cls`                                       | Clears the Windows console.                                                |

<br/>

## Everyday Database Commands

A database holds collections, and collections hold documents. The examples below use `myCollection`; replace it with your collection name. They cover common tasks such as finding, changing, sorting, and counting records.

| Task                        | Example                                                                                                                                                               |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Create a collection         | `db.createCollection("myCollection")`                                                                                                                                 |
| Add one document            | `db.myCollection.insertOne({ name: "John Doe", age: 30 })`                                                                                                            |
| Add several documents       | `db.myCollection.insertMany([{ name: "Jane Doe", age: 25 }, { name: "Mike Smith", age: 40 }])`                                                                        |
| Find all documents          | `db.myCollection.find()`                                                                                                                                              |
| Find matching documents     | `db.myCollection.find({ age: { $gt: 30 } })` — `$gt` means greater than. Other useful comparisons include `$lt` (less than), `$gte` (at least), and `$lte` (at most). |
| Match one of several values | `db.myCollection.find({ status: { $in: ["new", "processing"] } })`                                                                                                    |
| Match either condition      | `db.myCollection.find({ $or: [{ status: "new" }, { priority: "high" }] })`                                                                                            |
| Find one document           | `db.myCollection.findOne({ name: "Jane Doe" })`                                                                                                                       |
| Show selected fields        | `db.myCollection.find({}, { name: 1, age: 1, _id: 0 })` — returns only `name` and `age`.                                                                              |
| Sort results                | `db.myCollection.find().sort({ age: 1 })` — use `1` for ascending or `-1` for descending.                                                                             |
| Limit results               | `db.myCollection.find().limit(10)` — returns at most 10 documents.                                                                                                    |
| Count matching documents    | `db.myCollection.countDocuments({ status: "active" })`                                                                                                                |
| Update a field              | `db.myCollection.updateOne({ name: "John Doe" }, { $set: { age: 31 } })`                                                                                              |
| Update several matches      | `db.myCollection.updateMany({ status: "pending" }, { $set: { status: "review" } })`                                                                                   |
| Increase a number           | `db.myCollection.updateOne({ name: "John Doe" }, { $inc: { age: 1 } })`                                                                                               |
| Add a value to an array     | `db.myCollection.updateOne({ name: "John Doe" }, { $push: { hobbies: "cycling" } })`                                                                                  |
| Delete one match            | `db.myCollection.deleteOne({ name: "John Smith" })`                                                                                                                   |
| Delete matching documents   | `db.myCollection.deleteMany({ age: { $gt: 25 } })`                                                                                                                    |
| Delete every document       | `db.myCollection.deleteMany({})` — an empty filter matches all documents, so use this carefully.                                                                      |
| Remove a collection         | `db.myCollection.drop()` — deletes the collection and all its documents.                                                                                              |

<br/>

## MongoDB Compass

Compass is MongoDB's desktop app. It lets you connect to a database, browse documents, run queries, and inspect collections through a visual interface.

| Step             | What to do                                                                                                                                                                                             |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Install          | Download and install [MongoDB Compass](https://www.mongodb.com/try/download/compass).                                                                                                                  |
| Connect locally  | Start `mongod`, open Compass, and connect with `mongodb://localhost:27017`.                                                                                                                            |
| Connect to Atlas | In Atlas, open the deployment's **Connect** option and choose **Compass**. Copy the connection string, replace `<password>` with the database user's password, then paste it into Compass and connect. |
| Explore data     | Choose a database and collection to view documents. Use the Documents view to browse or edit data, and the query bar to filter results.                                                                |

<br/>

## MongoDB Atlas

Atlas is MongoDB's hosted database service. It runs the database in the cloud, so you can connect from your computer or application without starting a local `mongod` server.

| Step                            | What to do                                                                                                                                                             |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Create an account               | Sign in or create an account at [MongoDB Atlas](https://www.mongodb.com/atlas).                                                                                        |
| Create a project and deployment | Create a project, then create a database deployment. Choose an available provider and region; the Atlas setup flow shows the available deployment options.             |
| Allow your computer to connect  | Add your current IP address to the project's IP access list. Atlas blocks connections from addresses that are not allowed.                                             |
| Create a database user          | Create a database username and password with the access your app needs. This is separate from your Atlas website login.                                                |
| Get the connection string       | Open the deployment's **Connect** option and choose a method such as Compass, `mongosh`, or Drivers. Copy the provided connection string.                              |
| Connect                         | Replace `<password>` in the connection string with the database user's password, then use it in Compass, `mongosh`, or your application. Keep the full string private. |

**Simple connection checklist:** The deployment must be running, your IP must be allowed, and you must use a valid database user. If a password includes special URL characters, encode them in the connection string. See MongoDB's [Atlas connection guide](https://www.mongodb.com/docs/atlas/connect-to-database-deployment/) for the current steps and [Compass connection guide](https://www.mongodb.com/docs/atlas/compass-connection/) for Compass-specific instructions.

<br/>

## Import, Export, Backup, and Monitoring Tools

These command-line tools help move data, save backups, and check database activity. Run them from a terminal where MongoDB Database Tools are installed.

| Tool           | Purpose and example                                                                                                                                                                                                  |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mongoexport`  | Exports a collection to JSON or CSV. For CSV, list fields with `--fields`: `mongoexport --db=myDB --collection=addresses --out=addresses.csv --type=csv --fields=street,city,state,zip`.                             |
| `mongoimport`  | Imports JSON, CSV, or TSV data: `mongoimport --db=myDB --collection=contacts --file=contacts.json`.                                                                                                                  |
| `mongodump`    | Creates a binary database backup: `mongodump --uri="mongodb://localhost:27017/myDB" --out="<backup-folder>"`.                                                                                                        |
| `mongorestore` | Restores a dump: `mongorestore --uri="mongodb://localhost:27017/myDB" "<backup-folder>"`. Use `--nsFrom="myDB.*" --nsTo="restoredDB.*"` to restore under a different database name; `--drop` replaces matching data. |
| `bsondump`     | Converts BSON data to readable JSON: `bsondump --outFile=cities.json cities.bson`.                                                                                                                                   |
| `mongostat`    | Shows server activity; `--rowcount=20` limits output to 20 rows.                                                                                                                                                     |
| `mongotop`     | Shows time spent reading and writing; `mongotop 15` refreshes every 15 seconds.                                                                                                                                      |

<br/>

## Node.js Packages

A project's `package.json` lists its dependencies. Run this command from the project folder to install them into `node_modules`:

| Command       | What it does                                    |
| ------------- | ----------------------------------------------- |
| `npm install` | Installs the packages listed in `package.json`. |

<br/>

## Keep Atlas Credentials Safe

Atlas login details and database user details are different. Store database passwords and connection strings privately, and do not commit them to notes or source control. The original setup notes contain credentials, so they are intentionally not copied here.
