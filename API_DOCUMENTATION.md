# API Documentation - Blog System

## 1. Overview
Hệ thống Backend Blog cung cấp các API để quản lý người dùng, bài viết, danh mục, bình luận và tương tác (like/tag).

- **Base URL**: `http://localhost:3000` (mặc định)
- **Authentication**: Sử dụng JWT (JSON Web Token). Token cần được gửi trong header `Authorization: Bearer <token>`.

---

## 2. Database Models

### User
Người dùng hệ thống.
- `email` (String, Unique): Email đăng nhập.
- `password` (String): Mật khẩu (đã mã hóa).
- `name` (String, Optional): Tên hiển thị.
- `role`: `USER` hoặc `ADMIN`.

### Profile
Thông tin bổ sung của User (quan hệ 1-1).
- `bio` (String): Giới thiệu ngắn.
- `avatar` (String): URL ảnh đại diện.
- `website` (String): Website cá nhân.

### Category
Danh mục bài viết.
- `name` (String): Tên danh mục.
- `slug` (String, Unique): URL friendly name.

### Post
Bài viết blog.
- `title` (String): Tiêu đề.
- `slug` (String, Unique): URL tiêu đề.
- `content` (Text): Nội dung bài viết (có thể là HTML/Markdown).
- `thumbnail` (String): URL ảnh bìa.
- `published` (Boolean): Trạng thái hiển thị (`true`: công khai, `false`: nháp).
- `categoryId` (Int): ID danh mục.
- `authorId` (Int): ID người viết.

### Comment
Bình luận trong bài viết. Hỗ trợ bình luận lồng nhau (reply).
- `content`: Nội dung bình luận.
- `postId`: Bài viết chứa bình luận.
- `parentId` (Optional): ID của bình luận cha (nếu là reply).

---

## 3. API Endpoints

### 3.1 Authentication

#### Register
- **URL**: `/auth/register`
- **Method**: `POST`
- **Body** (`RegisterDto`):
  ```json
  {
    "email": "user@example.com", // Required, Email format
    "password": "password123",   // Required, Min 6 chars
    "name": "John Doe"           // Required
  }
  ```
- **Success (201)**: Trả về User object hoặc thông báo thành công.

#### Login
- **URL**: `/auth/login`
- **Method**: `POST`
- **Body** (`LoginDto`):
  ```json
  {
    "email": "user@example.com", // Required
    "password": "password123"    // Required
  }
  ```
- **Success (200)**:
  ```json
  {
    "accessToken": "eyJhbGciOiJIUz..."
  }
  ```

---

### 3.2 Users

#### Create User
- **URL**: `/user`
- **Method**: `POST`
- **Body** (`CreateUserDto`):
  ```json
  {
    "email": "newuser@gmail.com",
    "password": "123",
    "name": "New User"
  }
  ```

#### Get All Users
- **URL**: `/user`
- **Method**: `GET`
- **Response**: Array of Users.

#### Get One User
- **URL**: `/user/:id`
- **Method**: `GET`

#### Update User
- **URL**: `/user/:id`
- **Method**: `PATCH`
- **Body** (`UpdateUserDto` - Partial):
  ```json
  {
    "name": "Updated Name"
  }
  ```

#### Delete User
- **URL**: `/user/:id`
- **Method**: `DELETE`

---

### 3.3 Profiles

#### Get Current Profile
- **URL**: `/profiles/me`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <token>`

#### Update Profile
- **URL**: `/profiles`
- **Method**: `PATCH`
- **Headers**: `Authorization: Bearer <token>`
- **Body** (Dựa trên `CreateProfileDto` nhưng không cần `userId`):
  ```json
  {
    "bio": "Developer",
    "avatar": "https://img.com/a.png",
    "website": "https://me.com"
  }
  ```

---

### 3.4 Categories

#### Create Category (Admin)
- **URL**: `/category`
- **Method**: `POST`
- **Headers**: `Authorization: Bearer <token>`
- **Body** (`CreateCategoryDto`):
  ```json
  {
    "name": "Công nghệ", // Required
    "slug": "cong-nghe"  // Required
  }
  ```

#### Get Categories
- **URL**: `/category`
- **Method**: `GET`

---

### 3.5 Posts

#### Create Post
- **URL**: `/posts`
- **Method**: `POST`
- **Headers**: `Authorization: Bearer <token>`
- **Body** (`CreatePostDto`):
  ```json
  {
    "title": "NestJS Tutorial",
    "slug": "nestjs-tutorial",
    "content": "Content here...",
    "categoryId": 1,           // Optional
    "published": true,         // Optional (default false)
    "thumbnail": "url...",     // Optional
    "tagIds": [1, 2]           // Optional: Array of Tag IDs
  }
  ```

#### Get All Posts
- **URL**: `/posts`
- **Method**: `GET`

#### Get Post Detail
- **URL**: `/posts/:id`
- **Method**: `GET`

#### Update Post
- **URL**: `/posts/:id`
- **Method**: `PATCH`
- **Body**: Các trường như Create Post nhưng optional.

#### Delete Post
- **URL**: `/posts/:id`
- **Method**: `DELETE`

---

### 3.6 Post Tags

#### Add Tag to Post
- **URL**: `/posts/:postId/tags`
- **Method**: `POST`
- **Body** (`CreatePostTagDto`):
  ```json
  {
    "tagIds": [1, 3] // Array of Tag IDs to attach
  }
  ```

#### Remove Tag from Post
- **URL**: `/posts/:postId/tags/:tagId`
- **Method**: `DELETE`

---

### 3.7 Comments

#### Create Comment
- **URL**: `/comments` (Dự kiến, tùy thuộc vào controller)
- **Method**: `POST`
- **Headers**: `Authorization: Bearer <token>`
- **Body** (`CreateCommentDto`):
  ```json
  {
    "content": "Bài viết hay quá", // Required, Max 5000 chars
    "postId": 1,                   // Required
    "parentId": 2                  // Optional (nếu là reply cho comment #2)
  }
  ```

---

### 3.8 Likes

#### Like Post
- **URL**: `/post-likes` (Dự kiến)
- **Method**: `POST`
- **Body** (`CreatePostLikeDto`):
  ```json
  {
    "postId": 1,
    "userId": 1
  }
  ```

#### Like Comment
- **URL**: `/comment-likes` (Dự kiến)
- **Method**: `POST`
- **Body** (`CreateCommentLikeDto`):
  ```json
  {
    "commentId": 1,
    "userId": 1
  }
  ```

---

## 4. DTO Validation Rules

| DTO | Field | Rules |
|---|---|---|
| **RegisterDto** | email | IsEmail, NotEmpty |
| | password | MinLength(6), NotEmpty |
| | name | IsString, NotEmpty |
| **CreatePostDto** | title | IsString |
| | slug | IsString |
| | content | IsString |
| | categoryId | IsInt, Optional |
| | tagIds | IsArray, IsInt (each), Optional |
| **CreateCommentDto** | content | IsString, NotEmpty, MaxLength(5000) |
| | postId | IsInt, NotEmpty |
| | parentId | IsInt, Optional |

---

## 5. Error Responses
Hệ thống sử dụng định dạng lỗi chuẩn của NestJS:

**Validation Error (400 Bad Request)**
```json
{
  "statusCode": 400,
  "message": [
    "email must be an email",
    "password must be longer than or equal to 6 characters"
  ],
  "error": "Bad Request"
}
```

**Unauthorized (401)**
```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```