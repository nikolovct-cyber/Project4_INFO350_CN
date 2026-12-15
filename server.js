// Constantine Nikolov
// INFO350-002
// Project 4

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const GREETING = process.env.GREETING || 'Hello, Dashboard!';

// Middleware
app.use(express.json());
app.use(express.static('public'));

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// API user data
const users = [
    { id: 1, name: 'Constantine Nikolov', email: 'nikolovct@vcu.edu' },
    { id: 2, name: 'John Smith', email: 'JohnSmith@gmail.com' },
    { id: 3, name: 'Dr. Olson', email: 'eolson2@vcu.edu' }
];

// GET route
app.get('/api/items', (req, res) => {
    res.json(users);
});

// POST route
app.post('/api/items', (req, res) => {
    const newItem = { id: Date.now(), ...req.body };
    users.push(newItem);
    res.status(201).json(newItem);
});

// Greeting route
app.get('/api/greet', (req, res) => {
    res.json({ message: GREETING });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});