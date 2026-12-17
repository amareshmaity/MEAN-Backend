# MVC Structure

## What is MVC?

MVC stands for **Model–View–Controller**, a way to organize an application by separating data, presentation, and request handling.

## Purpose and benefits

MVC gives each part a clear responsibility. This keeps database code, response or presentation code, and request handling from becoming tangled together. It makes the application easier to understand, maintain, and extend as it grows.

This example is an Express REST API, so it returns JSON instead of rendering a View.

## Main parts

- **Model** (`Models/user.js`): Defines the user schema and Mongoose model. The schema describes document fields and rules; the model provides methods such as `find()`, `create()`, and `findByIdAndUpdate()` to work with MongoDB.
- **View**: The presentation returned to the client. In this API, controllers send JSON with `res.json()` rather than rendering templates.
- **Controller** (`Controllers/user.js`): Contains request handling logic. It reads parameters or body data, calls the model, and sends an HTTP response.
- **Route** (`Routes/user.js`): Connects an HTTP method and URL path to a controller function. It describes which handler runs, not the database logic.
- **Middleware** (`Middlewares/middleware.js`): Runs during the request cycle before the route handler. It can inspect or modify the request/response, perform shared tasks, then call `next()` to continue.
- **Connection** (`connection.js`): Connects Mongoose to MongoDB.
- **Application entry** (`index.js`): Creates the Express app, connects to MongoDB, registers middleware and routes, and starts the server.

## Request flow

1. The client sends an HTTP request, for example `GET /api/users/:id`.
2. `index.js` runs registered app middleware, then mounts the user router at `/api/users`.
3. `Routes/user.js` matches the remaining path and HTTP method, then calls the matching controller.
4. The controller reads input such as `req.params.id` or `req.body`, and uses the `User` model when database work is needed.
5. Mongoose applies the model and schema to query or update MongoDB.
6. The controller sends a response, such as JSON and an HTTP status code, back to the client.

`req.params` contains values from a route path (such as `:id`); `req.body` contains submitted data, parsed here by `express.urlencoded()`; `res` sends the response; `next()` passes control to the next middleware or handler.

## Routes in this example

- `GET /api/users` -> `handleGetAllUsers`: Read all users<br/>
- `POST /api/users` -> `handleCreateNewUser`: Create a user from the request body<br/>
- `GET /api/users/:id` -> `handleGetUserById`: Read one user by ID<br/>
- `PATCH /api/users/:id` -> `handleUpdateUserById`: Update fields for one user<br/>
- `DELETE /api/users/:id` -> `handleDeleteUserById`: Delete one user

These routes demonstrate **CRUD**: Create, Read, Update, and Delete. The router is mounted at `/api/users`, so its `/` and `/:id` paths are appended to that prefix.
