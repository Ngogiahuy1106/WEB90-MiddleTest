import bcrypt from "bcryptjs";
import crypto from "crypto";
import User from "../models/user.model.js";

export const register = async (req, res) => {
  try {
    const { userName, email, password } = req.body;
    if (!userName || !email || !password) {
      return res.status(400).json({ message: "Thiếu ttin bắt buộc" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email đã tồn tại" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ userName, email, password: hashedPassword });
    res.status(201).json({ message: "Đăng ký thành công", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Sai thông tin đăng nhập" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Sai thông tin đăng nhập" });

    const randomString = crypto.randomUUID();
    const apiKey = `mern-${user._id}-${user.email}-${randomString}`;

    user.apiKey = apiKey;
    await user.save();

    res.json({ message: "Đăng nhập thành công", apiKey });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
