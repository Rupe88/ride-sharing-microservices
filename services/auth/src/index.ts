import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { Request, Response } from 'express';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.routes.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.get('/health', async (req: Request, res: Response) => {
  res.status(200).json({
    message: 'Welcome to auth service huhu',
  });
});

app.use("/api/auth", authRoutes)

app.listen(PORT, () => {
  console.log(`auth service is running on port ${PORT}`);
  connectDB();
});
