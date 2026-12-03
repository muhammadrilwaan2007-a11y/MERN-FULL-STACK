
import express from "express";

import {
    addResource,
    getResources,
    getResourceById,
    updateResource,
    deleteResource
} from "../controller/resourceController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET all resources
router.get("/", protect, getResources);

// GET resource by ID
router.get("/:id", protect, getResourceById);

// CREATE resource
router.post("/", protect, addResource);

// UPDATE resource
router.put("/:id", protect, updateResource);

// DELETE resource
router.delete("/:id", protect, deleteResource);

export default router;
