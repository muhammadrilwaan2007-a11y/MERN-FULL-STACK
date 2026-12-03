
import express from "express";

import {
    registerUser,
    loginUser,
    getProfile,
    logoutUser
} from "../controller/authController.js";

import upload from "../middleware/uploadMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Register
router.post(
    "/register",
    upload.single("profileImage"),
    registerUser
);

// Login
router.post("/login", loginUser);

// Get logged-in user
router.get("/profile", protect, getProfile);

// Logout
router.post("/logout", logoutUser);

export default router;
