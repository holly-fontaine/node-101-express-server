// import files and packages up here
const express = require('express');
const morgan = require('morgan');
const path = require('path');
const data = require('./data.json');

// create your express server below
const app = express();

// add your routes and middleware below
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/data', (req, res) => {
    res.status(200).json(data);
});

// finally export the express application
module.exports = app;
