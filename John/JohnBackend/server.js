import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import bookRoutes from './routes/bookRoutes.js';

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors()); // Allow requests from frontend
app.use(express.json());

// Routes
app.use('/api/books', bookRoutes);

app.get('/', (req, res) => {
  res.send('📚 Book Inventory API is running...');
});

// Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
