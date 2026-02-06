import mongoose from "mongoose";

const connectDb = async () => {
    try {

        await mongoose.connect(process.env.MONGO_URL);

        console.log("✅ Database connected successfully");
    } catch (error) {
        console.error("❌ DB connection error:", error.message);
    }
};

export default connectDb;
