const prisma = require("../src/prisma");

const toggleLike = async (req, res) => {
  try {
    if (!prisma) {
      return res.status(503).json({ message: "Database unavailable" });
    }

    const { postId } = req.params;
    const numericPostId = Number(postId);
    if (Number.isNaN(numericPostId)) {
      return res.status(400).json({ message: "Invalid post id" });
    }

    const ipAddress = req.ip;

    const post = await prisma.post.findUnique({
      where: {
        id: numericPostId,
      },
    });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const existingLike = await prisma.like.findFirst({
      where: {
        postId: numericPostId,
        ipAddress,
      },
    });

    if (existingLike) {
      await prisma.like.delete({
        where: {
          id: existingLike.id,
        },
      });

      await prisma.post.update({
        where: {
          id: numericPostId,
        },
        data: {
          likeCount: {
            decrement: 1,
          },
        },
      });

      return res.json({ message: "Post unliked" });
    }

    await prisma.like.create({
      data: {
        postId: numericPostId,
        ipAddress,
      },
    });

    await prisma.post.update({
      where: {
        id: numericPostId,
      },
      data: {
        likeCount: {
          increment: 1,
        },
      },
    });

    return res.json({ message: "Post liked" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = { toggleLike };
