const prisma = require("../src/prisma");

const createPost = async (req, res) => {
  try {
    if (!prisma) {
      return res.status(503).json({ message: "Database unavailable" });
    }

    const { title, content, authorId } = req.body;
    let image = null;

    if (req.file) {
      image = `/uploads/${req.file.filename}`;
    }

    const post = await prisma.post.create({
      data: {
        title,
        content,
        image,
        authorId: authorId || req.user?.userId,
      },
    });

    res.status(201).json({ message: "Post created successfully", post });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllPost = async (req, res) => {
  try {
    if (!prisma) {
      return res.status(503).json({ message: "Database unavailable" });
    }

    const posts = await prisma.post.findMany({
      include: {
        author: true,
        comments: true,
        likes: true,
      },
      orderBy: { createdAt: "desc" },
    });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSinglePost = async (req, res) => {
  try {
    if (!prisma) {
      return res.status(503).json({ message: "Database unavailable" });
    }

    const { id } = req.params;
    const post = await prisma.post.findUnique({
      where: { id },
      include: {
        author: true,
        comments: true,
        likes: true,
      },
    });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updatePost = async (req, res) => {
  try {
    if (!prisma) {
      return res.status(503).json({ message: "Database unavailable" });
    }

    const { id } = req.params;
    const { title, content } = req.body;
    let image = undefined;

    if (req.file) {
      image = `/uploads/${req.file.filename}`;
    }

    const updatedPost = await prisma.post.update({
      where: { id },
      data: {
        title,
        content,
        ...(image ? { image } : {}),
      },
    });

    res.json({ message: "Post updated successfully", post: updatedPost });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    if (!prisma) {
      return res.status(503).json({ message: "Database unavailable" });
    }

    const { id } = req.params;
    await prisma.post.delete({
      where: { id },
    });

    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPost,
  getAllPost,
  getSinglePost,
  updatePost,
  deletePost,
};