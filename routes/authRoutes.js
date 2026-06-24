import express from "express";
const router = express.Router();
import sess from "../middleware/auth.js";
import { registerPage, resgisterPost, loginPage, loginUser, dashboard } from "../controllers/authController.js";

// Register page
router.get("/register", registerPage);

// Register user
router.post("/register", resgisterPost);

// Login page
router.get("/login", loginPage);

// Login user
router.post("/login", loginUser);

router.get("/dashboard", sess, dashboard);

export default router;