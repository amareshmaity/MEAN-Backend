const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const app = express();


// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/imageUpload', { useNewUrlParser: true, useUnifiedTopology: true });

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from the "uploads" directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
const uploadRouter = require('./route/route');
app.use('/', uploadRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
