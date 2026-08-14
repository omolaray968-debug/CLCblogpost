const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "CLC Blog Post API",
      version: "1.0.0",
      description:
        "A role-based backend API for a church blogging platform. Pastors and FOA admins can publish and manage content. Congregation can read, like, and comment.",
      contact: {
        name: "CLC Community",
      },
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Development server",
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    paths: {
      "/api/auth/register": {
      post: {
      summary: "Register a new user",
      requestBody: {
      required: true,
      content: {"application/json": {
      schema: {type: "object",properties: 
        {name: { type: "string" },
        email: { type: "string" },
        password: { type: "string" },
        role: { type: "string" },
       },
                 required: ["name", "email", "password", "role"],
                },
              },
            },
          },
          responses: {
            201: { message: "User created successfully" },
            400: { message: "User already exists or validation failed" },
          },
        },
      },
      "/api/auth/login": {
        post: {
          summary: "Login user and get JWT token",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    email: { type: "string" },
                    password: { type: "string" },
                  },
                  required: ["email", "password"],
                },
              },
            },
          },
          responses: {
            200: { description: "Login successful" },
            400: { description: "Invalid credentials" },
          },
        },
      },
      "/api/posts": {
        post: {
          summary: "Create a post",
          security: [{ BearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "multipart/form-data": {
                schema: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    content: { type: "string" },
                    image: { type: "string", format: "binary" },
                  },
                  required: ["title", "content"],
                },
              },
            },
          },
          responses: {
            201: { description: "Post created successfully" },
          },
        },
        get: {
          summary: "Get all posts",
          responses: {
            200: { description: "List of posts" },
          },
        },
      },
      "/api/posts/{id}": {
        get: {
          summary: "Get single post",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            200: { description: "Post found" },
            404: { description: "Post not found" },
          },
        },
        put: {
          summary: "Update a post",
          security: [{ BearerAuth: [] }],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: false,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    content: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Post updated successfully" },
          },
        },
        delete: {
          summary: "Delete a post",
          security: [{ BearerAuth: [] }],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            200: { description: "Post deleted successfully" },
          },
        },
      },
      "/api/comments/{postId}": {
        post: {
          summary: "Create a comment for a post",
          parameters: [
            {
              name: "postId",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    name: { type: "string" },
                    message: { type: "string" },
                  },
                  required: ["name", "message"],
                },
              },
            },
          },
          responses: {
            201: { description: "Comment created successfully" },
          },
        },
        get: {
          summary: "Get comments for a post",
          parameters: [
            {
              name: "postId",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            200: { description: "List of comments" },
          },
        },
      },
      "/api/comments/{id}": {
        delete: {
          summary: "Delete a comment",
          security: [{ BearerAuth: [] }],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            200: { description: "Comment deleted successfully" },
          },
        },
      },
      "/api/like/{postId}": {
        post: {
          summary: "Toggle like/unlike on a post",
          parameters: [
            {
              name: "postId",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            200: { description: "Like toggled" },
          },
        },
      },
    },
  },
};

const specs = swaggerJsdoc({ ...options, apis: [] });

module.exports = { swaggerUi, specs };
