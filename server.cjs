// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Load environment variables
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Cloud Atlas Connected'))
  .catch((err) => console.error('MongoDB Connection Error:', err));

// Updated User Schema with all form fields
const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, default: '' },
  dob: { type: String, default: '' },
  email: { type: String, required: true, unique: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

app.post('/api/auth/signup', async (req, res) => {
  const { firstName, lastName, dob, email, username, password } = req.body;

  try {
    // Check if username or email already exists
    const existingUser = await User.findOne({ 
      $or: [{ username }, { email }] 
    });
    
    if (existingUser) {
      return res.status(400).json({ message: 'Username or email already in use' });
    }

    const newUser = new User({
      firstName,
      lastName,
      dob,
      email,
      username,
      password,
    });

    await newUser.save();

    res.status(201).json({ 
      user: { 
        id: newUser._id,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.email,
        username: newUser.username 
      } 
    });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ message: 'Server error during signup' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    // Allow logging in via username OR email
    const user = await User.findOne({
      $or: [{ username: username }, { email: username }],
      password: password
    });

    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    res.json({ 
      user: { 
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        username: user.username 
      } 
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error during login' });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));