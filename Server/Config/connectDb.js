import mongoose from "mongoose";
const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database is connected");
  } catch (error) {
    console.log(`database error ${error}`);
  }
};

export default connectDb;
