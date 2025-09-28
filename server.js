const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/services', require('./routes/services'));

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => res.send('Backend is running'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));