import Router from "express";
import {register, login, logout} from "../controllers/auth.controller.js"
import { getProfile, createProfile } from "../controllers/profile.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = Router()

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

router.get("/getProfile", getProfile);
router.post("/createProfile", createProfile);
// router.patch("/editprofile");
// router.delete("/deleteprofile");

// Check whether the user's cookie contains a valid JWT
router.get("/check", authMiddleware, (req, res) => {
  res.status(200).json({
    authenticated: true,
    user: req.user
  });
});

export default router;