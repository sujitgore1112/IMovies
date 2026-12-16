import express from "express";
import mongoose from "mongoose";

const router = express.Router();

const movieSchema = new mongoose.Schema({}, { strict: false });

const Movie =
    mongoose.models.Movie || mongoose.model("Movie", movieSchema, "movies");

// Saari movies
router.get("/", async (req, res) => {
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
router.get("/:id", async (req, res) => {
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

export default router;