import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async() => {
  try {
    const dbUri = process.env.MONGODB_URL;
    if (!dbUri) {
      throw new Error("DATABASE environment variable is not set");
    }
    await mongoose.connect(dbUri)
    console.log(`MongoDb connected!/${DB_NAME}`);
  }
  catch(err) {
    console.log(`Error message ${err}`);
    process.exit(1);
  }
}

export default connectDB;