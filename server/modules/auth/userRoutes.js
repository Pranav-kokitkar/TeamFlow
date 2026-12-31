import express from "express";
import { RegisterUser, LoginUser, getCurrentUser } from "./userController.js";
import authMiddleware from "../../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", RegisterUser);
router.post("/login", LoginUser);
router.get("/me", authMiddleware, getCurrentUser);

export default router;
