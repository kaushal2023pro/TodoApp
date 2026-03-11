const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    current_time: {
        type: Date,
        default: Date.now,
    }
})

const Todo = mongoose.model("Todo",todoSchema);
module.exports = Todo;