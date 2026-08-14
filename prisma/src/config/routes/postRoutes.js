const express = require("express");
const router = express.Router();

const {
  createPost,
  getAllPost,
  getSinglePost,
  updatePost,
  deletePost,
} = require("../controllers/postController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddle");
const upload = require("../middleware/uploadMiddleware");
const { createPostValidator } = require("../validators/Postvalidator");
const validate = require("../middleware/validateMiddlware");

router.post(
  "/",
  authMiddleware,
  roleMiddleware("FOA_ADMIN", "CLC_PASTOR"),
  upload.single("image"),
  createPostValidator,
  validate,
  createPost
);

router.get("/", getAllPost);
router.get("/:id", getSinglePost);
router.put("/:id", authMiddleware, roleMiddleware("FOA_ADMIN", "CLC_PASTOR"), updatePost);
router.delete("/:id", authMiddleware, roleMiddleware("FOA_ADMIN", "CLC_PASTOR"), deletePost);

module.exports = router;