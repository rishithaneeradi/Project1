const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
const port = 4000;

// Middleware to parse JSON bodies and enable CORS
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/cosmetics-store', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Create a schema for the feedback
const feedbackSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
});

const Feedback = mongoose.model('Feedback', feedbackSchema);

// POST route to handle form submission
app.post('/submit-feedback', (req, res) => {
  const { name, email, message } = req.body;

  // Create a new feedback document
  const newFeedback = new Feedback({
    name,
    email,
    message
  });

  // Save feedback to MongoDB
  newFeedback.save()
    .then(() => {
      res.status(200).json({ message: 'Feedback submitted successfully!' });
    })
    .catch((err) => {
      res.status(500).json({ error: 'Failed to save feedback.' });
    });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});