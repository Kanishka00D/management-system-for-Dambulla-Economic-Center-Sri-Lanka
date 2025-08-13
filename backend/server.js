import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import wholesaleOrderRoutes from './routes/wholesaleOrderRoutes.js';
import wholesaleProductRoutes from './routes/wholeSellerProductRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

dotenv.config();
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: 'http://localhost:5173',
  })
);

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/wholesale', wholesaleOrderRoutes);
app.use('/api/wholeseller', wholesaleProductRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (_, res) => {
  res.send('Hello, World!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  await connectDB();
  console.log(`Server is running on http://localhost:${PORT}`);
});
