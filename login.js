const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
const port = 8000;

// Middleware to parse JSON bodies and enable CORS
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/login', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Create a schema for the login
const loginSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
});

const login = mongoose.model('login', loginSchema);

// POST route to handle form submission
app.post('/submit-login', (req, res) => {
  const { name, email, message } = req.body;

  // Create a new login document
  const newFeedback = new Loginback({
    name,
    email,
    message
  });

  // Save login to MongoDB
  newFeedback.save()
    .then(() => {
      res.status(200).json({ message: 'login submitted successfully!' });
    })
    .catch((err) => {
      res.status(500).json({ error: 'Failed to save login.' });
    });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});