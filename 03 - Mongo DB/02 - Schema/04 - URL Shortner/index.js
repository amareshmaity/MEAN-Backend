// import modules
const express = require("express");
const { connectToMongoDB } = require("./connect");
const urlRoute = require("./routes/url");
const URL = require('./models/url')
const app = express();
const PORT = 8001;

// connect to database
connectToMongoDB("mongodb://127.0.0.1:27017/short-url").then(() => console.log("MongoDB connected"));

// add middleware - to parse url
app.use(express.json());        // this middleware is used for json data(it is coming through post reqest)

// if path is /url, handle with urlRoute
app.use("/url", urlRoute);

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