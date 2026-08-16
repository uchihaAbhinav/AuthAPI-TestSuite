const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// In-memory user storage
const users = [];
const existingUsers = new Set(['Admin', 'name']); // Pre-existing users for testing

// Endpoints

// POST /api/auth/signup - User registration
app.post('/api/auth/signup', (req, res) => {
  const { username, email, password, firstName, lastName, mobileNumber } = req.body;

  // Validate required fields
  if (!username || !email || !password) {
    return res.status(400).send('Error: Missing required fields');
  }

  // Check if username already exists
  if (existingUsers.has(username)) {
    res.status(400);
    res.setHeader('Content-Type', 'text/plain;charset=UTF-8');
    return res.end('Error: Username is already taken!');
  }

  // Create new user
  const newUser = { username, email, password, firstName, lastName, mobileNumber };
  users.push(newUser);
  existingUsers.add(username);

  // Return success response
  res.status(201);
  res.setHeader('Content-Type', 'text/plain;charset=UTF-8');
  res.end('User registered successfully');
});

// POST /api/auth/login - User login
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;

  // Validate required fields
  if (!username || !password) {
    return res.status(400).json({ error: 'Missing username or password' });
  }

  // Check credentials (Admin user for testing)
  if (username === 'Admin' && password === 'Admin@1234') {
    return res.status(200).json({ 
      success: true, 
      message: 'Login successful',
      token: 'mock-jwt-token-12345'
    });
  }

  // Invalid credentials
  res.status(401).json({ error: 'Invalid Credentials' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Mock API server running at http://localhost:${PORT}`);
  console.log('Endpoints:');
  console.log('  POST http://localhost:3000/api/auth/signup');
  console.log('  POST http://localhost:3000/api/auth/login');
});
