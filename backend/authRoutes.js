import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User, getSecret, isAdminEmail } from "./shared.js";

const router = express.Router();

const makeToken = (user) =>
    jwt.sign({ id: user._id }, getSecret(), { expiresIn: "7d" });

const safeUser = (u) => ({
    id: u._id,
    name: u.name,
    email: u.email,
    isAdmin: isAdminEmail(u.email),
});

router.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "Saari fields bharo" });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: "Password kam se kam 6 letters ka rakho" });
        }

        const exists = await User.findOne({ email: email.toLowerCase() });
        if (exists) {
            return res.status(400).json({ message: "Ye email pehle se registered hai" });
        }

        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashed });

        res.status(201).json({ token: makeToken(user), user: safeUser(user) });
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email aur password dalo" });
        }

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(400).json({ message: "Email ya password galat hai" });
        }

        const ok = await bcrypt.compare(password, user.password);
        if (!ok) {
            return res.status(400).json({ message: "Email ya password galat hai" });
        }

        res.json({ token: makeToken(user), user: safeUser(user) });
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
});

export default router;