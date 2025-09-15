import mongoose from "mongoose";

// Connecting to mongodb
const connectDB = async () => {
    try {
        const mongodb_uri = process.env.MONGODB_URI;
		await mongoose.connect(mongodb_uri);
		console.log("Database connected");
	} catch (error) {
		console.log("Error connecting to mongodb:", error);
		process.exit(1); // Exit with failure
	}
};

export default connectDB;
