# MongoDB CRUD App

## Objective

Build a small Express application to practice MongoDB CRUD operations using Mongoose.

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
