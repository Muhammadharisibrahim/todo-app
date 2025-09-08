const express = require("express");
const connectMongodb = require("./init/mongodb");

const path = require('path');
const bodyParser = require('body-parser');

const todoRoute = require("./routes/todo");
const dotenv = require('dotenv');

// environment variable
dotenv.config();

console.log(process.env.PORT);

// init app
const app = express();

connectMongodb();



// set the view engine to ejs
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, 'public')));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use("/", todoRoute);

module.exports = app


