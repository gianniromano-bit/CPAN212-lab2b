const express = require('express');
const fs = require('fs').promises;
const app = express();

app.get('/callback', (req, res) => {
    setTimeout((callback) => {
        callback(null, { id: 1, name: 'Gianni' });
    }, 1000, (error, data) => {
        if (error) return res.status(500).json({ error });
        res.json(data);
    });
});

app.get('/promise', (req, res) => {
    new Promise((resolve) => {
        setTimeout(() => resolve({ id: 2, name: 'Gianni' }), 1000);
    })
    .then(data => res.json(data))
    .catch(error => res.status(500).json({ error }));
});

app.get('/async', async (req, res) => {
    try {
        const data = await new Promise((resolve) => {
            setTimeout(() => resolve({ id: 3, name: 'Gianni' }), 1000);
        });
        res.json(data);
    } catch (error) {
        res.status(500).json({ error });
    }
});

app.get('/file', async (req, res) => {
    try {
        const content = await fs.readFile('sample.txt', 'utf-8');
        res.json({ content });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

function simulateDelay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

app.get('/chain', async (req, res) => {
    try {
        await simulateDelay(500);
        const step1 = 'login';
        
        await simulateDelay(500);
        const step2 = 'fetch data';
        
        await simulateDelay(500);
        const step3 = 'render page';
        
        await simulateDelay(500);
        const step4 = 'print';

        res.json({ steps: [step1, step2, step3, step4] });
    } catch (error) {
        res.status(500).json({ error });
    }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
