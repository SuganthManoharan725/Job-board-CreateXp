import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Check if already connected
    if (mongoose.connections[0].readyState) {
      console.log('Already connected to the database');
      return;
    }

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI!);
    console.log('MongoDB connected successfully');
    console.log('Mongo URI:', process.env.MONGO_URI);

  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1); // Exit process with failure
  }
};

export default connectDB;
