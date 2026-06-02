import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Serve static files from current directory
app.use(express.static(path.join(__dirname)));

// SPA routing: serve index.html for any application route
app.get(['/', '/home', '/about', '/users', '/contact'], (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Catch-all middleware for SPA routes
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}/`);
    console.log(`📱 Test routes:`);
    console.log(`   http://localhost:${PORT}/`);
    console.log(`   http://localhost:${PORT}/about`);
    console.log(`   http://localhost:${PORT}/users`);
    console.log(`   http://localhost:${PORT}/contact`);
});
