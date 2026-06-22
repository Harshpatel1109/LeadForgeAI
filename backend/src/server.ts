import app from './app.js';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 5000;

// TODO: Establish MongoDB connection here:
// import { connectDB } from './config/db.js';
// connectDB();

app.listen(PORT, () => {
  console.log(`[LeadForge AI Server] Listening on http://localhost:${PORT}`);
  console.log(`[LeadForge AI Server] Environment: ${process.env.NODE_ENV || 'development'}`);
});
