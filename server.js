const express = require('express');
const mongoose = require('mongoose');
const employeeRoutes = require('./routes/employeeRoutes');

const app = express();
app.use(express.json());
app.use('/employees', employeeRoutes);

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/employee_management';
const port = process.env.PORT || 3000;

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err.message || err);
  res.status(500).json({ message: 'Internal server error' });
});
