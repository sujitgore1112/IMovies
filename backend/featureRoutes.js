import express from "express";
import mongoose from "mongoose";
import { Movie, User, Review, requireAuth, requireAdmin } from "./shared.js";

const router = express.Router();
const validId = (id) => mongoose.Types.ObjectId.isValid(id);

const cleanMovie = (b) => ({
    title: b.title,
    description: b.description,
    genre: b.genre,
    language: b.language,
    duration: Number(b.duration) || 0,
    releaseDate: b.releaseDate,
    posterUrl: b.posterUrl || "",
    trailerUrl: b.trailerUrl || "",
    rating: Number(b.rating) || 0,
    isActive: b.isActive !== false,
});

/* ---------- Movies ---------- */
router.get("/movies", async (req, res) => {
    try {
        const movies = await Movie.find({ isActive: { $ne: false } }).sort({ releaseDate: -1 });
        res.json({ success: true, count: movies.length, data: movies });
    } catch (err) {
        res.status(500).json({ success: false, message: "Server error" });
    }
});

router.get("/movies/:id", async (req, res) => {
    try {
        if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid id" });
        const movie = await Movie.findById(req.params.id);
        if (!movie) return res.status(404).json({ message: "Movie not found" });
        res.json({ success: true, data: movie });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

router.post("/movies", requireAuth, requireAdmin, async (req, res) => {
    try {
        if (!req.body.title) return res.status(400).json({ message: "Title zaroori hai" });
        const movie = await Movie.create(cleanMovie(req.body));
        res.status(201).json({ success: true, data: movie });
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Movie add nahi hui" });
    }
});

router.put("/movies/:id", requireAuth, requireAdmin, async (req, res) => {
    try {
        if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid id" });
        const movie = await Movie.findByIdAndUpdate(req.params.id, cleanMovie(req.body), { new: true });
        if (!movie) return res.status(404).json({ message: "Movie not found" });
        res.json({ success: true, data: movie });
    } catch (err) {
        res.status(500).json({ message: "Update nahi hua" });
    }
});

router.delete("/movies/:id", requireAuth, requireAdmin, async (req, res) => {
    try {
        if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid id" });
        await Movie.findByIdAndDelete(req.params.id);
        await Review.deleteMany({ movie: req.params.id });
        await User.updateMany({}, { $pull: { watchlist: req.params.id } });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ message: "Delete nahi hua" });
    }
});

/* ---------- Watchlist ---------- */
router.get("/watchlist", requireAuth, async (req, res) => {
    try {
        const u = await User.findById(req.user._id).populate("watchlist");
        res.json({ success: true, data: (u.watchlist || []).filter(Boolean) });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

router.post("/watchlist/:movieId", requireAuth, async (req, res) => {
    try {
        const id = req.params.movieId;
        if (!validId(id)) return res.status(400).json({ message: "Invalid id" });

        const has = req.user.watchlist.some((x) => String(x) === id);
        if (has) req.user.watchlist.pull(id);
        else req.user.watchlist.push(id);
        await req.user.save();

        res.json({ success: true, saved: !has, ids: req.user.watchlist.map(String) });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

/* ---------- Reviews ---------- */
router.get("/movies/:id/reviews", async (req, res) => {
    try {
        if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid id" });
        const reviews = await Review.find({ movie: req.params.id }).sort({ createdAt: -1 });
        const count = reviews.length;
        const average = count
            ? Math.round((reviews.reduce((s, r) => s + r.rating, 0) / count) * 10) / 10
            : 0;
        res.json({ success: true, count, average, reviews });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

router.post("/movies/:id/reviews", requireAuth, async (req, res) => {
    try {
        if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid id" });
        const rating = Number(req.body.rating);
        if (!(rating >= 1 && rating <= 5)) {
            return res.status(400).json({ message: "Rating 1 se 5 ke beech chuno" });
        }

        const review = await Review.findOneAndUpdate(
            { movie: req.params.id, user: req.user._id },
            {
                rating,
                comment: (req.body.comment || "").slice(0, 500),
                userName: req.user.name,
            },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );
        res.json({ success: true, data: review });
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Review save nahi hua" });
    }
});

router.delete("/reviews/:id", requireAuth, async (req, res) => {
    try {
        if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid id" });
        const review = await Review.findById(req.params.id);
        if (!review) return res.status(404).json({ message: "Review nahi mila" });

        const mine = String(review.user) === String(req.user._id);
        if (!mine && !req.isAdmin) return res.status(403).json({ message: "Allowed nahi hai" });

        await review.deleteOne();
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

export default router;