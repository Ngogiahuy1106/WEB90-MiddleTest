import crypto from "crypto";
import User from "../models/user.model.js";

export const authMiddleware = async (req, res, next) => {
  try {
    const apiKey = req.query.apiKey;
    if (!apiKey) {
      return res.status(401).json({ message: "Thiếu apiKey" });
    }

    const parts = apiKey.split("-");
    if (parts.length < 4) {
      return res.status(401).json({ message: "apiKey không hợp lệ" });
    }

    const userId = parts[1];
    const email = parts[2];

    const user = await User.findOne({ _id: userId, email });
    if (!user || user.apiKey !== apiKey) {
      return res.status(403).json({ message: "apiKey không hợp lệ hoặc đã hết hạn" });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
