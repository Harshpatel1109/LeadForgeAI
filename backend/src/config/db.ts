import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://localhost:27017/leadforgeai';
    
    // Connect mongoose
    await mongoose.connect(connStr);
    
    console.log(`[LeadForge DB] MongoDB connected: ${mongoose.connection.host}`);
  } catch (error: any) {
    console.error(`[LeadForge DB] Connection error: ${error.message}`);
    process.exit(1);
  }
};
export default connectDB;
