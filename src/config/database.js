import mongoose from "mongoose";

export const connectDb = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error(
      "MONGODB_URI is not configured. Create DevTinder/.env from .env.example and set your MongoDB Atlas connection string; configure the same variable in your server environment."
    );
  }

  await mongoose.connect(uri);
};
