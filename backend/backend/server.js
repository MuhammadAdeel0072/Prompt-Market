const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const userRoutes = require('./routes/users');
const promptRoutes = require('./routes/prompts');
const purchaseRoutes = require('./routes/purchases');
const reviewRoutes = require('./routes/reviews');

app.use('/api', userRoutes);
app.use('/api', promptRoutes);
app.use('/api', purchaseRoutes);
app.use('/api', reviewRoutes);

// Basic route
app.get('/', (req, res) => {
    res.send('AI Prompt Marketplace API is running...');
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log("Server running on port 5000");
});
