# Ecommerce Backend API

A robust backend for an ecommerce platform built with Node.js, Express, and MongoDB.

## 🚀 Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (Middleware), Express Session, Bcrypt (Password Hashing)
- **File Upload:** Multer
- **Email:** Nodemailer

## 🛠️ Setup & Installation

### Prerequisites

- Node.js installed
- MongoDB instance running

### Installation Steps

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add your configurations (MongoDB URI, Cloudinary credentials, etc.).
4. Start the development server:
   ```bash
   npm run dev
   ```

## 🔌 API Endpoints

### 🔐 Auth API

**Base URL:** `http://localhost:3000/api/v1/auth`

| Method | Endpoint     | Description               |
| :----- | :----------- | :------------------------ |
| POST   | `/signup`    | Register a new user       |
| POST   | `/otpverify` | Verify email with OTP     |
| POST   | `/resendotp` | Resend verification OTP   |
| POST   | `/login`     | User login                |
| POST   | `/logout`    | User logout               |
| GET    | `/dashboard` | Protected dashboard route |

#### Example: Signup

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

---

### 📂 Category API

**Base URL:** `http://localhost:3000/api/v1/category`

| Method | Endpoint              | Description             |
| :----- | :-------------------- | :---------------------- |
| POST   | `/createcategory`     | Create a new category   |
| GET    | `/allcaegorylist`     | List all categories     |
| POST   | `/createsubcategory`  | Create a sub-category   |
| GET    | `/allsubcaegorylist`  | List all sub-categories |
| PATCH  | `/updatecategory/:id` | Update category by ID   |
| DELETE | `/deletecategory/:id` | Delete category by ID   |
| DELETE | `/deleteallcategory`  | Delete all categories   |

#### Example: Create Category

```json
{
  "name": "Electronics",
  "description": "Gadgets and tech"
}
```

---

### 📦 Product API

**Base URL:** `http://localhost:3000/api/v1/product`

| Method | Endpoint         | Description                                    |
| :----- | :--------------- | :--------------------------------------------- |
| POST   | `/createproduct` | Create a product (Requires Multipart/FormData) |

#### Example: Create Product

**Fields (FormData):**

- `name`: iPhone 15
- `description`: Latest Apple phone
- `price`: 999
- `size`: Regular
- `color`: Black
- `ram`: 8GB
- `storage`: 128GB
- `category`: Smartphones
- `image`: (File upload)

---

## 📄 License

This project is licensed under the ISC License.
