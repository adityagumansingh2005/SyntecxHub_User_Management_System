# User Management System API

A RESTful API for managing users with MongoDB and Mongoose, secured with basic authentication.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete users
- **MongoDB Integration**: Data persistence with Mongoose ORM
- **Basic Authentication**: Secure API endpoints with username/password
- **Data Validation**: Comprehensive input validation and error handling
- **Soft Delete**: Users are marked inactive instead of permanently deleted
- **Password Hashing**: Passwords are securely hashed with bcryptjs
- **Timestamps**: Automatic tracking of creation and update times

## Technology Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing
- **dotenv** - Environment variables management

## Project Structure

```
user-management-system/
├── config/
│   └── database.js          # MongoDB connection
├── models/
│   └── User.js              # User schema definition
├── routes/
│   └── userRoutes.js        # API endpoints
├── middleware/
│   └── auth.js              # Basic authentication middleware
├── server.js                # Main server file
├── package.json             # Dependencies
├── .env                     # Environment variables
├── .gitignore              # Git ignore file
└── README.md               # This file
```

## Installation

1. **Clone or extract the project**
   ```bash
   cd "d:\SyntecxHub\User Management System"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Ensure MongoDB is running**
   - Make sure MongoDB is installed and running on `localhost:27017`
   - Or update the `MONGO_URI` in `.env` file to point to your MongoDB instance

4. **Configure environment variables** (optional)
   Edit `.env` file if you want to change default settings:
   ```
   MONGO_URI=mongodb://localhost:27017/user_management
   PORT=5000
   BASIC_AUTH_USERNAME=admin
   BASIC_AUTH_PASSWORD=password123
   ```

5. **Start the server**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:5000`

## API Documentation

### Authentication

All API endpoints require **Basic Authentication**. Include the Authorization header:

```
Authorization: Basic base64(username:password)
```

Default credentials:
- **Username**: `admin`
- **Password**: `password123`

In Postman, you can use the "Basic Auth" tab to enter credentials automatically.

---

## Endpoints

### 1. **Health Check**
- **Endpoint**: `GET /api/health`
- **Description**: Check if API is running
- **Response**: 
  ```json
  {
    "success": true,
    "message": "API is running"
  }
  ```

### 2. **Create User**
- **Endpoint**: `POST /api/users`
- **Description**: Create a new user
- **Authentication**: Required
- **Request Body**:
  ```json
  {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "password": "securePassword123",
    "phone": "1234567890",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  }
  ```
- **Required Fields**: firstName, lastName, email, password
- **Optional Fields**: phone, address, city, state, zipCode, country
- **Response** (201 Created):
  ```json
  {
    "success": true,
    "message": "User created successfully",
    "data": {
      "id": "507f1f77bcf86cd799439011",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com",
      "phone": "1234567890",
      "isActive": true,
      "createdAt": "2024-01-15T10:30:00Z"
    }
  }
  ```

### 3. **Get All Users**
- **Endpoint**: `GET /api/users`
- **Description**: Retrieve all active users
- **Authentication**: Required
- **Query Parameters**: None
- **Response** (200 OK):
  ```json
  {
    "success": true,
    "message": "Users retrieved successfully",
    "count": 5,
    "data": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "firstName": "John",
        "lastName": "Doe",
        "email": "john.doe@example.com",
        "phone": "1234567890",
        "isActive": true,
        "createdAt": "2024-01-15T10:30:00Z",
        "updatedAt": "2024-01-15T10:30:00Z"
      }
    ]
  }
  ```

### 4. **Get User by ID**
- **Endpoint**: `GET /api/users/:id`
- **Description**: Retrieve a specific user by ID
- **Authentication**: Required
- **URL Parameter**: `id` - MongoDB user ID
- **Response** (200 OK):
  ```json
  {
    "success": true,
    "message": "User retrieved successfully",
    "data": {
      "_id": "507f1f77bcf86cd799439011",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com",
      "phone": "1234567890",
      "isActive": true,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  }
  ```

### 5. **Update User**
- **Endpoint**: `PUT /api/users/:id`
- **Description**: Update user information
- **Authentication**: Required
- **URL Parameter**: `id` - MongoDB user ID
- **Request Body** (all fields optional):
  ```json
  {
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane.smith@example.com",
    "phone": "9876543210",
    "address": "456 Oak Ave",
    "city": "Boston",
    "state": "MA",
    "zipCode": "02101",
    "country": "USA",
    "isActive": true
  }
  ```
- **Response** (200 OK):
  ```json
  {
    "success": true,
    "message": "User updated successfully",
    "data": {
      "id": "507f1f77bcf86cd799439011",
      "firstName": "Jane",
      "lastName": "Smith",
      "email": "jane.smith@example.com",
      "updatedAt": "2024-01-15T11:00:00Z"
    }
  }
  ```

### 6. **Delete User** (Soft Delete)
- **Endpoint**: `DELETE /api/users/:id`
- **Description**: Delete a user (marks as inactive)
- **Authentication**: Required
- **URL Parameter**: `id` - MongoDB user ID
- **Response** (200 OK):
  ```json
  {
    "success": true,
    "message": "User deleted successfully",
    "data": {
      "id": "507f1f77bcf86cd799439011",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com",
      "isActive": false
    }
  }
  ```

---

## Testing with Postman

### Setup Postman Collection

1. **Open Postman**
2. **Create a new collection** named "User Management API"

### Configure Base URL and Authentication

1. **Edit Collection** → **Variables**
   - Add variable: `baseUrl` = `http://localhost:5000`
   - Add variable: `username` = `admin`
   - Add variable: `password` = `password123`

2. **In each request**, set authentication:
   - Go to **Auth** tab
   - Select **Basic Auth**
   - Username: `{{username}}`
   - Password: `{{password}}`

### Test Cases

#### 1. Health Check
```
Method: GET
URL: {{baseUrl}}/api/health
Auth: None required
```

#### 2. Create User
```
Method: POST
URL: {{baseUrl}}/api/users
Auth: Basic Auth (admin/password123)
Body (JSON):
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "password": "secure123",
  "phone": "1234567890",
  "city": "New York"
}
```

#### 3. Get All Users
```
Method: GET
URL: {{baseUrl}}/api/users
Auth: Basic Auth (admin/password123)
```

#### 4. Get User by ID
```
Method: GET
URL: {{baseUrl}}/api/users/[USER_ID_FROM_CREATE]
Auth: Basic Auth (admin/password123)
```

#### 5. Update User
```
Method: PUT
URL: {{baseUrl}}/api/users/[USER_ID]
Auth: Basic Auth (admin/password123)
Body (JSON):
{
  "firstName": "Jane",
  "phone": "9876543210",
  "city": "Boston"
}
```

#### 6. Delete User
```
Method: DELETE
URL: {{baseUrl}}/api/users/[USER_ID]
Auth: Basic Auth (admin/password123)
```

### Import Postman Collection (JSON)

Save this as `User-Management-API.postman_collection.json`:

```json
{
  "info": {
    "name": "User Management API",
    "description": "CRUD operations for user management",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{baseUrl}}/api/health",
          "host": ["{{baseUrl}}"],
          "path": ["api", "health"]
        }
      }
    },
    {
      "name": "Create User",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "auth": {
          "type": "basic",
          "basic": [
            {
              "key": "username",
              "value": "{{username}}"
            },
            {
              "key": "password",
              "value": "{{password}}"
            }
          ]
        },
        "body": {
          "mode": "raw",
          "raw": "{\"firstName\": \"John\", \"lastName\": \"Doe\", \"email\": \"john@example.com\", \"password\": \"secure123\"}"
        },
        "url": {
          "raw": "{{baseUrl}}/api/users",
          "host": ["{{baseUrl}}"],
          "path": ["api", "users"]
        }
      }
    },
    {
      "name": "Get All Users",
      "request": {
        "method": "GET",
        "auth": {
          "type": "basic",
          "basic": [
            {
              "key": "username",
              "value": "{{username}}"
            },
            {
              "key": "password",
              "value": "{{password}}"
            }
          ]
        },
        "url": {
          "raw": "{{baseUrl}}/api/users",
          "host": ["{{baseUrl}}"],
          "path": ["api", "users"]
        }
      }
    }
  ],
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:5000"
    },
    {
      "key": "username",
      "value": "admin"
    },
    {
      "key": "password",
      "value": "password123"
    }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "User not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Error creating user",
  "error": "Error details"
}
```

---

## Data Validation Rules

### User Schema

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| firstName | String | Yes | Min 2 characters |
| lastName | String | Yes | Min 2 characters |
| email | String | Yes | Valid email format, unique |
| password | String | Yes | Min 6 characters (hashed before storage) |
| phone | String | No | 10-digit number |
| address | String | No | - |
| city | String | No | - |
| state | String | No | - |
| zipCode | String | No | - |
| country | String | No | - |
| isActive | Boolean | No | Default: true |

---

## Security Features

- ✅ Basic Authentication for all endpoints
- ✅ Password hashing with bcryptjs (10 salt rounds)
- ✅ Email uniqueness validation
- ✅ Input validation and sanitization
- ✅ Error messages don't expose sensitive information
- ✅ Passwords excluded from API responses
- ✅ Environment variables for sensitive data

---

## Troubleshooting

### MongoDB Connection Failed
- Ensure MongoDB is running: `mongod` command
- Check `MONGO_URI` in `.env` file
- Verify MongoDB is accessible on localhost:27017

### Port Already in Use
- Change `PORT` in `.env` file
- Or kill the process using the port

### Authentication Errors
- Verify Basic Auth header format: `Authorization: Basic base64(username:password)`
- Check credentials in `.env` file
- Use Postman's "Basic Auth" tab for automatic encoding

### Duplicate Email Error
- Each email must be unique
- Use different email for new user or update existing user email

---

## Next Steps

1. Implement JWT authentication (optional)
2. Add role-based access control (RBAC)
3. Add user login endpoint
4. Implement refresh tokens
5. Add email verification
6. Add password reset functionality
7. Add request logging and monitoring

---

## License

ISC

## Author

User Management System
