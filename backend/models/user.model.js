import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { USER_ROLES } from "../constants/app.constants.js";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    interestedTopics: { type: [String], default: [] },
    bio: { type: String, default: "" },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"],
    },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, enum: Object.values(USER_ROLES), default: USER_ROLES.USER },
    avatar: { type: String },
  },
  { timestamps: true }
);

// Hash password before saving when modified.
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

/**
 * Compares a plaintext password against the stored bcrypt hash.
 * @param {string} enteredPassword
 * @returns {Promise<boolean>}
 */
UserSchema.methods.comparePassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

// Strip sensitive and internal fields from serialized JSON responses.
UserSchema.set("toJSON", {
  transform: function (doc, ret) {
    delete ret.password;
    delete ret.__v;
    return ret;
  },
});

export default mongoose.model("User", UserSchema);
