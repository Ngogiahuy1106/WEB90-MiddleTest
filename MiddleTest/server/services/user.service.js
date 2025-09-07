import bcrypt from "bcryptjs";
import crypto from "crypto";
import User from "../models/User.js";

export const registerUser = async ({ userName, email, password }) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) throw new Error("Email đã tồn tại");

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ userName, email, password: hashedPassword });
  return user;
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("Email không tồn tại");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Sai Password");

  const randomString = crypto.randomBytes(16).toString("hex");
  const apiKey = `mern-${user._id}-${user.email}-${randomString}`;
  user.apiKey = apiKey;
  await user.save();

  return apiKey;
};

export const verifyApiKey = async (apiKey) => {
  if (!apiKey) throw new Error("Thiếu apiKey");
  const user = await User.findOne({ apiKey });
  if (!user) throw new Error("apiKey không hợp lệ");
  return user;
};
