const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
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

// Health check
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'AI Prompt Marketplace API is running...'
    });
});

// Health check for DB
app.get('/api/health', (req, res) => {
    db.query('SELECT 1', (err) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Database connection failed',
                data: null
            });
        }
        res.json({
            success: true,
            message: 'API and Database are healthy',
            data: null
        });
    });
});

// 404 handler — always return JSON
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.originalUrl} not found`,
        data: null
    });
});

// Global error handler — always return JSON
app.use((err, req, res, next) => {
    console.error('Server Error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        data: null
    });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

// Catch unhandled errors to prevent crashes
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
});
process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err);
});
