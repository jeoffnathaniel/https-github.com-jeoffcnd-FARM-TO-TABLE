const mongoose = require('mongoose');
const express = require('express');
const app = express();
require('dotenv').config();


mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log(' Connected to MongoDB'))
.catch((err) => console.error(' MongoDB connection error:', err));

app.use(express.json());

app.listen(3000, () => {
  console.log(`Server running at http://localhost:3000`);
});
