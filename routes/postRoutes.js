import express from "express";
import authMiddleware from "../middleware/auth.js";
import { createPage, createPost, getPosts, getSinglePost, deletePost, editPost, updatePost, logout } from "../controllers/postController.js";
const router = express.Router();

// Create post page
router.get("/create", authMiddleware, createPage);

// Create post
router.post("/create", authMiddleware, createPost);

// Get all posts
router.get("/", getPosts);

// Single post
router.get("/:id", getSinglePost);

// Delete post
router.delete("/:id", authMiddleware, deletePost);

// Edit page
router.get("/edit/:id", authMiddleware, editPost);

// Update post
router.put("/:id", authMiddleware, updatePost);

router.get("/logout", logout);

export default router;