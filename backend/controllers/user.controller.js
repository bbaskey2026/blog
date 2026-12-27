import { userService } from "../services/index.js";
import { asyncHandler } from "../utils/index.js";

export const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await userService.getCurrentUser(req.user.id);
  res.status(200).json(user);
});

export const updateProfile = asyncHandler(async (req, res) => {
  const result = await userService.updateProfile(req.user._id, req.body);
  res.status(200).json(result);
});
