import mongoose from 'mongoose';
import express from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import userRoutes from './routes/userRoutes.js';
import authRoutes from './routes/authRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('Starting server...');
console.log('Current directory:', __dirname);

dotenv.config();

const app = express();

// Enable CORS
app.use(cors({
  origin: true, // allow all origins in development
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'Origin', 'X-Requested-With']
}));

app.get('/', (req, res) => {
  res.send('Welcome to the API');
});

// create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)){
    fs.mkdirSync(uploadsDir);
    console.log('Created uploads directory:', uploadsDir);
}


console.log('Connecting to MongoDB...');
const mongoUri = process.env.MONGODB_URI;
mongoose.connect(mongoUri)

.then(() => {
  console.log('Connected to MongoDB');
  console.log('Current database:', mongoose.connection.db.databaseName);
})
.catch((err) => console.error('MongoDB connection error:', err));


app.use(express.json());

// Add request logging middleware
app.use((req, res, next) => {
  console.log('Headers:', req.headers);
  console.log('Body:', req.body);
  next();
});

// // Test route
// app.get('/api/test', (req, res) => {
//   try {
//     res.json({ message: 'Server is running!' });
//   } catch (error) {
//     console.error('Error in test route:', error);
//     res.status(500).json({ message: error.message });
//   }
// });

console.log('mounting routes...');
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/upload', uploadRoutes);

  // error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ message: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log('Current directory:', process.cwd());
});
