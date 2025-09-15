import express from "express";
import dotenv from "dotenv";

dotenv.config();

import connectDB from "./config/db.js";
import noteRoutes from "./routes/noteRoutes.js";
import rateLimiter from "./middleware/rateLimiter.js";

// Initializing express app and the port
const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(express.json());
app.use(rateLimiter);

// Setting up our routes
app.use("/api/notes", noteRoutes);

app.get("/", (req, res) => {
	res.send("express api");
});

// Connecting to the db
connectDB().then(() => {
	// Listening to the port
	app.listen(PORT, () => {
		console.log(`App listening on port ${PORT}`);
	});
});
