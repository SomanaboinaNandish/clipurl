import express from 'express';
import cors from 'cors';
import { nanoid } from 'nanoid';
import os from 'os';
import { initDB } from './db.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let db;

// Utility to get local IP
function getLocalIP() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost';
}

const LOCAL_IP = getLocalIP();
const BASE_URL = `http://${LOCAL_IP}:${PORT}`;

// Create snippet
app.post('/api/snippet', async (req, res) => {
    try {
        const { content, password, expires_at, one_time } = req.body;
        if (!content) {
            return res.status(400).json({ error: 'Content is required' });
        }

        const id = nanoid(10);
        await db.run(
            'INSERT INTO snippets (id, content, password, expires_at, one_time) VALUES (?, ?, ?, ?, ?)',
            [id, content, password || null, expires_at || null, one_time ? 1 : 0]
        );

        res.json({ id, url: `${BASE_URL}/v/${id}` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create snippet' });
    }
});

// Get snippet
app.get('/api/snippet/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const snippet = await db.get('SELECT * FROM snippets WHERE id = ?', id);

        if (!snippet) {
            return res.status(404).json({ error: 'Snippet not found' });
        }

        // Check expiry
        if (snippet.expires_at && new Date(snippet.expires_at) < new Date()) {
            await db.run('DELETE FROM snippets WHERE id = ?', id);
            return res.status(410).json({ error: 'Snippet expired' });
        }

        res.json({
            content: snippet.password ? null : snippet.content,
            hasPassword: !!snippet.password,
            created_at: snippet.created_at,
            one_time: !!snippet.one_time
        });

        // Delete if one-time and NO password (served immediately)
        if (snippet.one_time && !snippet.password) {
            await db.run('DELETE FROM snippets WHERE id = ?', id);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to retrieve snippet' });
    }
});

// Verify password and get content
app.post('/api/snippet/:id/verify', async (req, res) => {
    try {
        const { id } = req.params;
        const { password } = req.body;
        const snippet = await db.get('SELECT * FROM snippets WHERE id = ?', id);

        if (!snippet) {
            return res.status(404).json({ error: 'Snippet not found' });
        }

        if (snippet.password === password) {
            res.json({ content: snippet.content });
            
            // Delete if one-time (served after verification)
            if (snippet.one_time) {
                await db.run('DELETE FROM snippets WHERE id = ?', id);
            }
        } else {
            res.status(401).json({ error: 'Invalid password' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Verification failed' });
    }
});

// Get Server Info (for frontend)
app.get('/api/info', (req, res) => {
    res.json({ localIp: LOCAL_IP, port: PORT, baseUrl: BASE_URL });
});

// Root route for status check
app.get('/', (req, res) => {
    res.send(`ClipURL API is running on port ${PORT}. Access the UI at port 5173.`);
});

async function start() {
    try {
        db = await initDB();
        const server = app.listen(PORT, '0.0.0.0', () => {
            console.log(`ClipURL Backend running at ${BASE_URL}`);
        });

        server.on('error', (e) => {
            if (e.code === 'EADDRINUSE') {
                console.error(`Port ${PORT} is already in use. Please kill the other process or use a different port.`);
            } else {
                console.error('Server error:', e);
            }
            process.exit(1);
        });
    } catch (err) {
        console.error('Failed to initialize database:', err);
        process.exit(1);
    }
}

start();
