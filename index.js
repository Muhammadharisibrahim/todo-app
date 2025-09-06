const express = require("express");
const connectMongodb = require("./init/mongodb");
const Todo = require("./models/Todo");
const path = require('path');
const bodyParser = require('body-parser');
const moment = require('moment');
const momentTimezone = require('moment-timezone');


const PORT = 3000;
// init app
const app = express();

connectMongodb();



// set the view engine to ejs
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, 'public')));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


app.get("/", async (req, res, next) => {
    try {
        const todos = await Todo.find({}).sort({createdAt: 1});
        res.locals.moment=moment;
        res.locals.tz=momentTimezone;
        res.render("index", {title: "List todo", todos});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
})

app.get("/add-todo", (req, res, next) => {
    try {
        res.render("newTodo",{title: "Add todo"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
})

app.get("/update-todo", (req, res, next) => {
    try {
        res.render("updateTodo",{title: "Update todo"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
})

app.get("/delete-todo", (req, res, next) => {
    try {
        res.render("deleteTodo",{title: "Delete todo"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
})

app.post("/add-todo", async(req, res, next) => {
    try {
        const {title, desc} = req.body;
        if(!title){
            return res.status(400).json({message: "Title is required"});
        }

        const newTodo = new Todo({title, desc});
        await newTodo.save()
        res.redirect("/");
    } catch (error) {
        res.status(500).json({message: error.message});
    }
})
// listen for requests
app.listen(PORT, () => {
    console.log('Server is listening on port ' + PORT);
})
