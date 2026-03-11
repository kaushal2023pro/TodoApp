const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");
const Todo = require("./models/todo.js");

const MongoURL = "mongodb://127.0.0.1:27017/todos";

main().then(() => {
    console.log("MongoDB connections successful!")
}).catch((err) => {
    console.log(err);
})

async function main(){
    await mongoose.connect(MongoURL)
}

// Redirect root to /todos
app.get("/", (req,res) => {
    res.redirect("/todos");
})

// Show all todos
app.get("/todos", async (req,res) => {
    let getTodos = await Todo.find({});
    console.log(getTodos);
    res.send({getTodos});
})

// add todo in db
app.get("/todos/add",(req,res) => {
    const todo = new Todo({
        title: "MERN Stack video",
    })

    todo.save().then((data) => {
        console.log("Saved!",data);
        res.send({data});
    }).catch((err) => {
        console.log(err);
        res.send("Something went wrong!");
    })
})

app.listen(port, () => {
    console.log(`Server started at ${port}`);
})