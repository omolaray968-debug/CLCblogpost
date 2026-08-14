const express = require("express");
const app = express();

app.use("/uploads", express.static("uploads"));
app.use(express.json());

const authRoutes = require("../routes/authRoutes");
const postRoutes = require("../routes/postRoutes");
const likeRoutes = require("../routes/likeRoutes");
const commentRoutes = require("../routes/commentRoutes");

const { swaggerUi, specs } = require("../swagger");
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

app.get("/", (req, res) => {
  res.json({
    message: "CLC blog API is running",
    documentation: "http://localhost:5000/api-docs",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/like", likeRoutes);
app.use("/api/comments", commentRoutes);

const errorHandler = require("../middleware/errorMiddleware");
app.use(errorHandler);

module.exports = app;