import express from "express";

import authenticate from "../../../middleware/auth.middleware.js";
import { allowRoles } from "../../../middleware/role.middleware.js";

import {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost,
  publishPost,
  schedulePost,
  unpublishPost,
  toggleFeatured,
} from "../controllers/admin.controller.js";

import {
  getComments,
  createEditorialComment,
  updateComment,
  deleteComment,
  approveComment,
  rejectComment,
  scheduleComment,
  togglePinComment,
} from "../controllers/comment.controller.js";

import uploadBlogCover from "../middleware/uploadBlogCover.middleware.js";
import { uploadBlogCoverImage } from "../controllers/media.controller.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| BLOG ADMIN AUTHENTICATION
|--------------------------------------------------------------------------
*/

router.use(authenticate, allowRoles("ADMIN"));

/*
|--------------------------------------------------------------------------
| BLOG COVER IMAGE UPLOAD
|--------------------------------------------------------------------------
|
| POST /api/v1/admin/blog/media/upload
|
| Field name: file
| Max size: 8MB
|
|--------------------------------------------------------------------------
*/

router.post(
  "/media/upload",
  uploadBlogCover.single("file"),
  uploadBlogCoverImage,
);

/*
|--------------------------------------------------------------------------
| BLOG POSTS
|--------------------------------------------------------------------------
*/

router.post("/", createPost);
router.get("/", getPosts);

/*
|--------------------------------------------------------------------------
| COMMENTS
|--------------------------------------------------------------------------
*/

router.get("/comments", getComments);

router.post("/:id/comments", createEditorialComment);

router.patch("/comments/:commentId", updateComment);
router.delete("/comments/:commentId", deleteComment);

router.post("/comments/:commentId/approve", approveComment);
router.post("/comments/:commentId/reject", rejectComment);
router.post("/comments/:commentId/schedule", scheduleComment);
router.post("/comments/:commentId/pin", togglePinComment);

/*
|--------------------------------------------------------------------------
| SINGLE POST
|--------------------------------------------------------------------------
*/

router.get("/:id", getPost);
router.patch("/:id", updatePost);
router.delete("/:id", deletePost);

router.post("/:id/publish", publishPost);
router.post("/:id/schedule", schedulePost);
router.post("/:id/unpublish", unpublishPost);

router.patch("/:id/featured", toggleFeatured);

export default router;