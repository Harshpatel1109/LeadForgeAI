import express from 'express';
import cors from 'cors';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API health probe route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'LeadForge AI backend API online.' });
});

// TODO: Mount API controllers once implemented
// import leadRoutes from './routes/leadRoutes.js';
// app.use('/api/leads', leadRoutes);

export default app;
