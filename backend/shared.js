import mongoose from "mongoose";
import jwt from "jsonwebtoken";

export const getSecret = () => process.env.JWT_SECRET || "imovies_secret_key";

const ADMIN_EMAILS = [
    "sujitmarathagore@gmail.com",
    (process.env.ADMIN_EMAIL || "").toLowerCase(),
].filter(Boolean);

export const isAdminEmail = (email = "") =>
    ADMIN_EMAILS.includes(email.toLowerCase());

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        password: { type: String, required: true },
        watchlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "Movie" }],
    },
    { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model("User", userSchema);

export const Movie =
    mongoose.models.Movie ||
    mongoose.model("Movie", new mongoose.Schema({}, { strict: false }), "movies");

const reviewSchema = new mongoose.Schema(
    {
        movie: { type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true, index: true },
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        userName: String,
        rating: { type: Number, min: 1, max: 5, required: true },
        comment: { type: String, trim: true, maxlength: 500, default: "" },
    },
    { timestamps: true }
);
reviewSchema.index({ movie: 1, user: 1 }, { unique: true });

export const Review = mongoose.models.Review || mongoose.model("Review", reviewSchema);

export const requireAuth = async (req, res, next) => {
    try {
        const h = req.headers.authorization || "";
        const token = h.startsWith("Bearer ") ? h.slice(7) : null;
        if (!token) return res.status(401).json({ message: "Pehle login karo" });

        const { id } = jwt.verify(token, getSecret());
        const user = await User.findById(id);
        if (!user) return res.status(401).json({ message: "User nahi mila" });

        req.user = user;
        req.isAdmin = isAdminEmail(user.email);
        next();
    } catch (err) {
        res.status(401).json({ message: "Session khatam, dobara login karo" });
    }
};

export const requireAdmin = (req, res, next) =>
    req.isAdmin ? next() : res.status(403).json({ message: "Sirf admin ke liye" });