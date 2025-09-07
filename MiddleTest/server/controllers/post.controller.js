import * as postService from "../services/post.service.js";
import { verifyApiKey } from "../services/user.service.js";

export const createPost = async (req, res) => {
  try {
    const apiKey = req.query.apiKey;
    const user = await verifyApiKey(apiKey);
    const { content } = req.body;
    const post = await postService.createPost({ userId: user._id.toString(), content });
    res.status(201).json({ message: "Tạo post thành công", post });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updatePost = async (req, res) => {
  try {
    const apiKey = req.query.apiKey;
    const user = await verifyApiKey(apiKey);
    const { content } = req.body;
    const { id } = req.params;
    const post = await postService.updatePost({ postId: id, userId: user._id.toString(), content });
    res.status(200).json({ message: "Cập nhật thành công", post });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
