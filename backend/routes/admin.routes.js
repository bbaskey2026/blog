import express from "express";
import { getAllUsers } from "../controllers/index.js";
import { verifyAdminByEmail } from "../middlewares/index.js";

const router = express.Router();

router.get("/users", verifyAdminByEmail, getAllUsers);

export default router;
