<<<<<<< HEAD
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
=======
# MVC Architecture

## What Is MVC?

Model–View–Controller (MVC) is a software design pattern that separates an application into three cooperating parts. Each part has a focused responsibility, making code easier to understand, change, and maintain.

## The Three Components

### Model

- Represents and manages application data and its rules.
- Reads and writes data through a database or other storage layer.
- In this project, `Models/user.js` defines a Mongoose schema and the `User` model.

### View

- Presents information to the user, usually as HTML or another response format.
- Displays data supplied by the application logic; it should not own database access or request routing.
- In an API, JSON responses can serve as the output representation. The `Views` folder is currently empty.

### Controller

- Handles application behavior for a request.
- Validates input, calls model operations, and chooses the response or view.
- In this project, `Controllers/user.js` contains handlers for listing, creating, retrieving, updating, and deleting users.

## Request Flow

```text
Client request
     ↓
Route matches method and URL
     ↓
Controller handles the request
     ↓
Model reads or changes data
     ↓
Controller returns a response or view
     ↓
Client receives the result
```

In this Express app, `index.js` mounts the user router at `/api/users`. `Routes/user.js` maps URL paths and HTTP methods to controller functions; controllers use the Mongoose model in `Models/user.js` and return JSON responses.

## Project Structure

```text
03 - MVC/
├── Controllers/
│   └── user.js       # Request handling and CRUD logic
├── Models/
│   └── user.js       # User schema and database model
├── Routes/
│   └── user.js       # URL and HTTP method mappings
├── Views/            # Presentation templates (currently empty)
├── Middlewares/      # Shared request processing
├── connection.js     # MongoDB connection
└── index.js          # App setup and router mounting
```

## Why Use MVC?

- **Separation of concerns:** Data, request behavior, and presentation have distinct roles.
- **Maintainability:** Changes to one responsibility are less likely to affect unrelated code.
- **Reusability:** Models and controllers can support multiple routes or views.
- **Team collaboration:** Work can be divided across data, application logic, and presentation.
- **Testability:** Components can be tested with fewer dependencies on one another.

## Practical Guidelines

- Keep route files focused on mapping requests to handlers.
- Keep controllers focused on request handling and response decisions.
- Keep database schemas and persistence logic in models.
- Keep presentation logic in views or response serializers.
- Put shared request processing, such as logging, in middleware.
- Avoid putting the entire application in one file; keep boundaries clear without creating unnecessary layers.

## MVC and Related Patterns

MVC is a pattern, not a requirement of a particular language or framework. Frameworks may name or divide these responsibilities differently. In an API, a separate view-template layer may be absent, while controllers still shape JSON responses. The goal is clear separation of responsibilities, not a fixed folder layout.

## Run This Example

From this directory, install dependencies and start the app:

```bash
npm install
npm start
```

The app connects to MongoDB at `mongodb://127.0.0.1:27017/Mini_APP` and listens on port `8000`.
>>>>>>> ff01b98503f47a8f173694f4896be80612045031
