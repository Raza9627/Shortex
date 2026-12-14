import express from "express"
import { authLimiter } from "../middleware/rateLimitMiddleware.js";
import { registerUser,getAllUsers,loginUser,getUserProfile,updateProfile,changePassword,forgotPassword,resetPassword,logoutUser } from "../controllers/authControllers.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router=express.Router();

router.post("/register",authLimiter,registerUser);
router.post("/login",authLimiter,loginUser);
router.post("/logout", authMiddleware, logoutUser);
router.get("/profile",authMiddleware, getUserProfile)
router.patch("/profile", authMiddleware, updateProfile);
router.patch("/change-password", authMiddleware, changePassword);
router.post("/forgot-password",authLimiter, forgotPassword);
router.post("/reset-password/:token",authLimiter, resetPassword);
router.get("/users", authMiddleware, getAllUsers);
export default router