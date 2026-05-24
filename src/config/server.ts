import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config();

const MongoUrl: string = process.env.MONGO_URL!;

if (!MongoUrl) {
  throw new Error(
    "MONGO_URL missing"
  );
}

export async function connectDB() {
  try {
    await mongoose.connect(MongoUrl);
    console.log(
      "MongoDB Connected"
    );
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}