const mysql = require('mysql2');

// Use a connection pool instead of a single connection
// This automatically handles reconnection and is more robust
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '007036072',
    database: 'ai_prompt_marketplace',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test the connection on startup
pool.getConnection((err, connection) => {
    if (err) {
        console.error("Database connection failed:", err.message);
        console.error("Make sure MySQL is running and the database 'ai_prompt_marketplace' exists.");
    } else {
        console.log("Database connected successfully");
        connection.release();
    }
});

module.exports = pool;
