import mongoose from 'mongoose';
import express from 'express';
import dotenv from 'dotenv';

import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import userRoutes from './routes/userRoutes.js';
import authRoutes from './routes/authRoutes.js';


dotenv.config();
// dotenv.config({ path: './backend/.env' });
const app = express();

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log(' Connected to MongoDB') )
.catch((err) => console.error(' MongoDB connection error:', err));


app.use(express.json());

// connect routers
productRoutes(app);
orderRoutes(app);
userRoutes(app);
authRoutes(app);


app.listen(3000, () => {
  console.log(`Server running at http://localhost:3000`);
});
