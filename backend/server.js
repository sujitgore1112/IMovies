import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import "dotenv/config";
import connectDB from "./config/db.js";
import authRoutes from "./authRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("movies is running");
});

// ---------- Movies ----------
const movieSchema = new mongoose.Schema({}, { strict: false });
const Movie =
    mongoose.models.Movie || mongoose.model("Movie", movieSchema, "movies");

// Saari movies
app.get("/api/movies", async (req, res) => {
    try {
        const movies = await Movie.find({ isActive: { $ne: false } }).sort({
            releaseDate: -1,
        });
        res.json({ success: true, count: movies.length, data: movies });
    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

// Ek movie (details page)
app.get("/api/movies/:id", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ success: false, message: "Invalid id" });
        }
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({ success: false, message: "Movie not found" });
        }
        res.json({ success: true, data: movie });
    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

// ---------- Auth ----------
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();