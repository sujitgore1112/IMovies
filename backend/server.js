import cors from "cors";
import express from "express";
import "dotenv/config";
import connectDB from "./config/db.js";
import authRoutes from "./authRoutes.js";
import featureRoutes from "./featureRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("IMovies API is running");
});

app.use("/api/auth", authRoutes);
app.use("/api", featureRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();