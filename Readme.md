# Church Blog Backend API

A role-based backend API for a church blogging platform designed specifically for the CLC community. This platform allows pastors and authorized team members (FOA) to publish and manage content, while the congregation can actively engage by reading, liking, and commenting on posts.

This project is designed to provide a secure and scalable content management system for churches, ministries, and faith-based communities.

##  User Roles & Permissions

This API strictly enforces Role-Based Access Control  with two primary roles:

### 1. Admins (CLCpastors & FOA)
- **Full Blog Control**: Can create, update, publish, and delete blog posts.
- **Moderation**: Can delete inappropriate comments on any post.
- **Management**: Have full administrative privileges over the platform's content.

### 2. Members (Audience/Congregation)
- **Read-Only Access to Content**: Can view all published blog posts.
- **Engagement**: Can "like" and "unlike" posts.
- **Discussion**: Can add comments to posts (but cannot delete posts or other people's comments).

##  Features 
- **JWT Authentication**: Secure user login and registration.
- **Role-Based Access Control (RBAC)**: Strict permission enforcement between Admins and Members.
- **Blog Post CRUD**: Create, Read, Update, Delete functionality for posts.
- **Comments System**: Interactive discussion threads on posts.
- **Like/Unlike Posts**: User engagement tracking.
- **Image Uploads**: Support for blog post cover images.
- **Protected Routes**: Secure endpoints requiring valid authentication.
- **Admin Moderation**: Tools for Admins to maintain community guidelines.

## 🛠️ Tech Stack 
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: JavaScript 
- **Database**: PostgreSQL
- **ORM**: Prisma ORM
- **Security**: JWT Authentication, Bcrypt (Password Hashing)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- PostgreSQL installed and running

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/omolaray968-debug/CLC-blog-post-backend.git
   cd CLC-blog-post-backend
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Set up Environment Variables
   Create a `.env` file in the root directory and add the following variables:
   ```env
   HOST=localhost
   PORT=5000
   DATABASE_URL="postgresql://user:password@localhost:5432/clc_blog"
   The API will be available at `http://localhost:5000`
   # Security
   SECRET_KEY=your-secret-key-here
   HASH_WATER=your-water-here
   ```
 
4. Run Database Migrations
   ```bash
   npx prisma migrate dev --name init
   ```

5. Start the Server
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

## API Endpoints Overview
*(Note: This section should be updated with actual endpoint paths as they are developed)*

- **Auth**: `POST /api/auth/register`, `POST /api/auth/login`
- **Posts**: `GET /api/posts`, `POST /api/posts` (Admin only), `DELETE /api/posts/:id` (Admin only)
- **Comments**: `POST /api/posts/:id/comments`, `DELETE /api/comments/:id` (Admin or Comment Owner)
- **Likes**: `POST /api/posts/:id/like`
