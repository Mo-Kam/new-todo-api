require('dotenv').config();

const express = require("express");
const cors = require('cors');
const app = express();

//Middleware - body parsing
app.use(express.json()); //parse JSON bodies
app.use(cors('*'));

let todos = [
    {id: 1, task: 'Finish Week 4 slides', completed: false},
    {id: 2, task: 'Deploy API (today!)', completed: true},
];

//GET All - Read
app.get('/todos', (req, res) => {
    res.status(200).json(todos); //Send array as JSON
});

//POST New - Create
app.post('/todos', (req, res) => {
    const newTodo = {id: todos.length + 1, ...req.body}; //Auto-ID
    todos.push(newTodo);
    res.status(201).json(newTodo); //Echo back
});

//PATCH Update - Partial
app.patch('/todos/:id', (req, res) => {
    const todo = todos.find(t => t.id === parseInt(req.params.id)); //Array.find()
    if(!todo) return res.status(404).json({message: "Todo not found" });
    Object.assign(todo, req.body); // Merge: eg. {completed: true}
    res.status(200).json(todo);
});

// DELETE Remove
app.delete("/todos/.id", (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = todos.length;
    todos = todos.filter(t => t.id !== id); // Array.filter() - non-destructive
    if (todos.length === initialLength) return res.status(404).json({error: "Not found"});
    res.status(202).send(); //Silent success
});

app.get('/todos/completed', (req, res) => {
    const completed = todos.filter((t) => t.completed);
    res.json(completed); //Custom Read
});

// ERROR HANDLING
app.use((err, req, res, next) => {
    res.status(500).json({error: 'Server error!'});
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`APP is listening on Port ${PORT}`);
});