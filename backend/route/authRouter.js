import express from "express";
import {
    registerUser,
    loginUser,
    getProfile
} from "../controller/authController.js";

import upload from "../middleware/uploadMiddleware.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", upload.single("profileImage"), registerUser);

router.post("/login", loginUser);

router.get("/profile", authMiddleware, getProfile);

export default router;