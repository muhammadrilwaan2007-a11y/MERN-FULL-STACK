import express from "express";

import {
    addResource,
    getResources,
    getResourceById,
    updateResource,
    deleteResource
} from "../controller/resourceController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", addResource);
router.get("/", getResources);
router.get("/:id", getResourceById);
router.put("/:id", updateResource);
router.delete("/:id", deleteResource);

export default router;