import express from "express";
import { getCurrentUser, login, register, updateProfile } from "../controllers/index.js";
import { auth, validate } from "../middlewares/index.js";
import { loginSchema, registerSchema, updateProfileSchema } from "../schemas/index.js";

const router = express.Router();

router.get("/me", auth, getCurrentUser);
router.put("/update-profile", auth, validate(updateProfileSchema), updateProfile);
router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

export default router;
