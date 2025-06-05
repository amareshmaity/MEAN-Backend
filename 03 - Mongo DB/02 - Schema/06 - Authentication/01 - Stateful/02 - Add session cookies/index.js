// import modules
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");


// import custom modules
const { connectToMongoDB } = require("./connect");

// import custom middlewares
const {checkAuth} = require("./middlewares/auth");


// import routes
const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/user");






// express app
const app = express();
const PORT = 8000;

// connect to database
connectToMongoDB("mongodb://127.0.0.1:27017/Authentication").then(() => console.log("MongoDB connected"));


// To tell express that we use EJS template engine (for SSR)
app.set("view engine", "ejs");                  // Set EJS template engine
app.set("views", path.resolve("./views"));      // tell express where is your views (.ejs files)


// add middlewares
app.use(express.json());                            // add middleware - to parse url (json data)
app.use(express.urlencoded({ extended: false }));   // middleware to handle form data
app.use(cookieParser());                            // middleware to extract(parse) data from cookie

// http request for routes
app.use("/", checkAuth, staticRoute);
app.use("/user", userRoute);  // "/user" routes handle the signup form data when signup form is submitted




// listen : start the server
app.listen(PORT, () => console.log("Server started at port ", PORT));