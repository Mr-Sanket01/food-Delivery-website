import dns from "dns";
import mongoose from "mongoose";

dns.setServers(["1.1.1.1"]);

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://sanketjadhavxuse2007_db_user:pjI6t2H4SrvhFv00@cluster0.rkxqti0.mongodb.net/FoodFrenzy')
        .then(() => console.log('DB CONNECTED'));
}

