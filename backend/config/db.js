import dns from "dns";
import mongoose from "mongoose";

try {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (e) {
    // dns.setServers may fail in constrained container environments
}

export const connectDB = async () => {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
        console.error('CRITICAL: MONGODB_URI environment variable is not defined!');
        return;
    }
    try {
        await mongoose.connect(mongoUri);
        console.log('DB CONNECTED');
    } catch (error) {
        console.error('DB Connection Error:', error);
    }
}

