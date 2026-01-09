import mongoose from "mongoose";
const connectDB = async () => {
    try {
        const conection = await mongoose.connect(process.env.MONGO_URI);
        // const conection = await mongoose.connect('mongodb://localhost:27017/couponManagment');
        console.log("Database Connect successfull");

    } catch (err) {
        console.error("❌ DB Error:", err.message);
        process.exit(1);
    }
}
export default connectDB;