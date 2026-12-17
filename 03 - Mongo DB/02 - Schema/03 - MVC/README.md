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
