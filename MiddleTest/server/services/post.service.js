import Post from "../models/Post.js";

export const createPost = async ({ userId, content }) => {
  if (!content) throw new Error("Chưa có nội dung");
  const post = await Post.create({ userId, content });
  return post;
};

export const updatePost = async ({ postId, userId, content }) => {
  const post = await Post.findById(postId);
  if (!post) throw new Error("Ko tồn tại");
  if (post.userId !== userId) throw new Error("Ko có quyền cập nhật");

  post.content = content || post.content;
  post.updatedAt = new Date();
  await post.save();
  return post;
};
