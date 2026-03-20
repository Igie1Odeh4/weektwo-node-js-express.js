const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Middleware to parse JSON with error handling
app.use(express.json({
  strict: true,
  verify: (req, res, buf) => {
    try {
      JSON.parse(buf);
    } catch (e) {
      throw new Error('INVALID_JSON');
    }
  }
}));

// Request logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Serve static files from 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Home route
app.get('/fd', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint returning a message
app.get('/', (req, res) => {
  res.send('My Week2 API');
});

// Register POST route
app.post('/register', (req, res) => {
  const { username, email } = req.body;

  // Validate required fields
  if (!username || !email) {
    return res.status(400).json({ error: 'Username and email are required' });
  }

  console.log('Registered user:', { username, email });

  res.json({
    message: `Hello, ${username}! Your email ${email} has been registered.`
  });
});

// Example user route
app.get('/users/:id', (req, res) => {
  const { id } = req.params;
  const userId = parseInt(id, 10);
  console.log(userId);
  res.json({ message: `User with ID ${userId} requested.` });
});

// Error handler for invalid JSON
app.use((err, req, res, next) => {
  if (err.message === 'INVALID_JSON') {
    return res.status(400).json({ error: 'Invalid JSON format' });
  }
  next(err); // pass other errors along
});

// Catch-all 404 for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});