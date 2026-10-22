import dns from "dns";
import mongoose from "mongoose";

dns.setServers(["1.1.1.1"]);

export const connectDB = async () => {
    const mongoUri = process.env.MONGODB_URI || 'mongodb+srv://sanketjadhavxuse2007_db_user:pjI6t2H4SrvhFv00@cluster0.rkxqti0.mongodb.net/FoodFrenzy';
    try {
        await mongoose.connect(mongoUri);
        console.log('DB CONNECTED');
    } catch (error) {
        console.error('DB Connection Error:', error);
    }
}

