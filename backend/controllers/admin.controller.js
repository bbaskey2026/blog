import { adminService } from "../services/index.js";
import { asyncHandler } from "../utils/index.js";

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await adminService.listUsers();
  res.json({ users });
});
