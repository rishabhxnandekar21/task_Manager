const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const Task = require("./models/Task");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Serve frontend
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Get all tasks
app.get("/tasks", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// Add task
app.post("/tasks", async (req, res) => {
    const task = new Task({
        title: req.body.title,
        description: req.body.description,
        status: req.body.status || "Pending"
    });

    await task.save();
    res.json(task);
});

// Update status
app.put("/tasks/:id", async (req, res) => {
    const task = await Task.findById(req.params.id);
    task.status = req.body.status;
    await task.save();
    res.json(task);
});

// Delete task
app.delete("/tasks/:id", async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.send("Task deleted");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});