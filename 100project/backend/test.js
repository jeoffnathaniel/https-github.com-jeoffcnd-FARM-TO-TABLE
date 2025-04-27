// from server.js
import mongoose from 'mongoose';
import express from 'express';
const app = express();
import dotenv from 'dotenv';
dotenv.config({ path: './backend/.env' });

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log(' Connected to MongoDB') )
.catch((err) => console.error(' MongoDB connection error:', err));

app.use(express.json());

app.listen(3000, () => {
  console.log(`Server running at http://localhost:3000`);
});


// test adding data to the database
import { saveUserTest} from './controllers/userControllers.js'

// Example user data
const user1 = { email: "lbj@gmail.com", firstName: "Lebron", middleName: "Goat", lastName: "James", password: "password123", userType: "customer" };

saveUserTest(user1)
    .then(() => console.log("Test user saved"))
    .catch(err => console.log("Error saving user:", err));
