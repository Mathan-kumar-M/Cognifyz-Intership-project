const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3005;

app.use(cors());
app.use(express.json()); // Essential for parsing JSON bodies
app.use(express.static(path.join(__dirname, 'public')));

// In-memory "database"
let items = [
    { id: 1, name: 'Sample Item 1' },
    { id: 2, name: 'Sample Item 2' }
];
let currentId = 3;

// RESTful API Endpoints

// CREATE
app.post('/api/items', (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Name is required' });
    
    const newItem = { id: currentId++, name };
    items.push(newItem);
    res.status(201).json(newItem);
});

// READ (All)
app.get('/api/items', (req, res) => {
    res.json(items);
});

// READ (One)
app.get('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = items.find(i => i.id === id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
});

// UPDATE
app.put('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name } = req.body;
    
    const itemIndex = items.findIndex(i => i.id === id);
    if (itemIndex === -1) return res.status(404).json({ error: 'Not found' });
    
    items[itemIndex].name = name || items[itemIndex].name;
    res.json(items[itemIndex]);
});

// DELETE
app.delete('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = items.length;
    items = items.filter(i => i.id !== id);
    
    if (items.length === initialLength) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
});

app.listen(PORT, () => {
    console.log(`Task 5 API Server running on http://localhost:${PORT}`);
});
