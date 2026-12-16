import { Router } from "express";
import { registerUser, loginUser, me, logoutUser } from "../controller/auth.controller.js"
import { protect } from "../middlewares/auth.middleware.js";
const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, me);
router.post("/logout", protect, logoutUser);
export default router;
