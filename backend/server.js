// backend/server.js
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Basic Hello World Route
app.get('/api/message', (req, res) => {
    res.json({ message: "Hello World from the Backend!" });
});

// Start the server directly without waiting for a DB
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running smoothly on port ${PORT}`);
});
