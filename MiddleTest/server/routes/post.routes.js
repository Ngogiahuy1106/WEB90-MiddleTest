import express from "express";
import * as postController from "../controllers/post.controller.js";

const router = express.Router();

router.post("/", postController.createPost);
router.put("/:id", postController.updatePost);

export default router;
