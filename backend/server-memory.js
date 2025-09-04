const express = require('express');
const cors = require('cors');
require('dotenv').config();

const employeeRoutes = require('./routes/employeeRoutes-memory');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/employees', employeeRoutes);

const PORT = process.env.PORT || 5000;

// For testing without MongoDB, we'll start the server immediately
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log('Note: Using in-memory storage for testing. Install MongoDB for persistence.');
});

// Optional: MongoDB connection (commented out for testing)
/*
const mongoose = require('mongoose');
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/employee_management';

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });
*/
