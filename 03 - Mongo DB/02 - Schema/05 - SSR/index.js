// import modules
const express = require("express");
const path = require("path");       // this is path module to work with paths

const { connectToMongoDB } = require("./connect");
const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter");
const URL = require('./models/url')

const app = express();
const PORT = 8001;

// connect to database
connectToMongoDB("mongodb://127.0.0.1:27017/short-url").then(() => console.log("MongoDB connected"));


// To tell express that we use EJS template engine
app.set("view engine", "ejs");                  // Set EJS template engine
app.set("views", path.resolve("./views"));      // tell express where is your views (.ejs files)


app.use(express.json());                            // add middleware - to parse url (json data)
app.use(express.urlencoded({ extended: false }));   // middleware to handle form data



app.use("/url", urlRoute);      // if path is /url, handle with urlRoute
app.use("/", staticRoute);      // for SSR


// get request for redirect to original URL (use localhost:8001/shortid in search bar of browser)
app.get('/:shortId', async(req, res) => {
    const shortId = req.params.shortId;         // get the short id from url

    // update the databse timestamp respect to the shortId
    const entry = await URL.findOneAndUpdate({
        shortId
    }, { $push: {
        visitHistory: {
            timeStamp: Date.now(),
        },
    },});

    // redirect to the actual url with short id as new url
    res.redirect(entry.redirectURL); 
});



// listen
app.listen(PORT, () => console.log(`Server started at PORT ${PORT}`));