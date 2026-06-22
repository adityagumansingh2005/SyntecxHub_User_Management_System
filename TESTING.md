# Testing Guide - User Management System API

## Prerequisites

- Node.js and npm installed
- MongoDB running locally or accessible
- Postman installed (recommended for API testing)
- cURL (for command-line testing)

---

## Test Scenarios

### Scenario 1: Create Multiple Users

#### Request 1: Create User 1
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "password": "password123"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com"
  }
}
```

Save the `id` for later tests.

#### Request 2: Create User 2
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  -d '{
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane.smith@example.com",
    "password": "securepass456"
  }'
```

---

### Scenario 2: Retrieve Users

#### Get All Users
```bash
curl -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  http://localhost:5000/api/users
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com"
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "firstName": "Jane",
      "lastName": "Smith",
      "email": "jane.smith@example.com"
    }
  ]
}
```

#### Get Specific User
```bash
curl -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  http://localhost:5000/api/users/507f1f77bcf86cd799439011
```

**Expected Response:**
```json
{
  "success": true,
  "message": "User retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### Scenario 3: Update User

```bash
curl -X PUT http://localhost:5000/api/users/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  -d '{
    "firstName": "Jonathan",
    "phone": "5551234567",
    "city": "New York"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "Jonathan",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "5551234567",
    "city": "New York"
  }
}
```

---

### Scenario 4: Delete User

```bash
curl -X DELETE \
  -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  http://localhost:5000/api/users/507f1f77bcf86cd799439011
```

**Expected Response:**
```json
{
  "success": true,
  "message": "User deleted successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "Jonathan",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "isActive": false
  }
}
```

---

## Error Test Cases

### Test 1: Invalid Authentication
```bash
curl http://localhost:5000/api/users
```

**Expected Response (401):**
```json
{
  "success": false,
  "message": "No authorization header provided"
}
```

### Test 2: Wrong Credentials
```bash
curl -H "Authorization: Basic d3Jvbmc6d3Jvbmc=" \
  http://localhost:5000/api/users
```

**Expected Response (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

### Test 3: Duplicate Email
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  -d '{
    "firstName": "Another",
    "lastName": "Person",
    "email": "john.doe@example.com",
    "password": "password123"
  }'
```

**Expected Response (400):**
```json
{
  "success": false,
  "message": "Email already registered"
}
```

### Test 4: Missing Required Field
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  -d '{
    "firstName": "John",
    "lastName": "Doe"
  }'
```

**Expected Response (400):**
```json
{
  "success": false,
  "message": "Please provide all required fields (firstName, lastName, email, password)"
}
```

### Test 5: Invalid Email Format
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "invalid-email",
    "password": "password123"
  }'
```

**Expected Response (500):** Will fail validation

### Test 6: Invalid User ID
```bash
curl -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  http://localhost:5000/api/users/invalid-id
```

**Expected Response (404):**
```json
{
  "success": false,
  "message": "Invalid user ID"
}
```

### Test 7: Non-existent User
```bash
curl -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  http://localhost:5000/api/users/507f1f77bcf86cd799439999
```

**Expected Response (404):**
```json
{
  "success": false,
  "message": "User not found"
}
```

---

## Postman Test Collection

### Setup Steps

1. **Import Collection**
   - Open Postman
   - Click File → Import
   - Upload `User-Management-API.postman_collection.json`

2. **Configure Environment**
   - Set baseUrl: `http://localhost:5000`
   - Set username: `admin`
   - Set password: `password123`

3. **Run Tests in Order**
   - Health Check
   - Create User 1
   - Create User 2
   - Get All Users
   - Get User by ID (use ID from Create User 1)
   - Update User
   - Delete User

---

## Validation Test Cases

### Valid Data Examples

#### User with All Fields
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "password": "securePassword123",
  "phone": "1234567890",
  "address": "123 Main Street",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001",
  "country": "USA"
}
```

#### User with Minimum Fields
```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "jane@example.com",
  "password": "password123"
}
```

### Invalid Data Examples

#### Invalid Email
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "not-an-email",
  "password": "password123"
}
```

#### Short Password (< 6 characters)
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "pass"
}
```

#### Invalid Phone (not 10 digits)
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "123"
}
```

#### Short First Name (< 2 characters)
```json
{
  "firstName": "J",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

---

## Performance Testing

### Test Large Number of Requests

Create 100 users in sequence:
```bash
for i in {1..100}; do
  curl -X POST http://localhost:5000/api/users \
    -H "Content-Type: application/json" \
    -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
    -d "{
      \"firstName\": \"User$i\",
      \"lastName\": \"Test\",
      \"email\": \"user$i@example.com\",
      \"password\": \"password123\"
    }"
done
```

Retrieve all users:
```bash
curl -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  http://localhost:5000/api/users
```

---

## Security Testing

### Test 1: SQL Injection (MongoDB Injection)
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  -d '{
    "firstName": "{\"$gt\": \"\"}",
    "lastName": "Test",
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Result:** Should be treated as regular string value, no injection

### Test 2: XSS in Input
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  -d '{
    "firstName": "<script>alert(\"XSS\")</script>",
    "lastName": "Test",
    "email": "xss@example.com",
    "password": "password123"
  }'
```

**Result:** Input is stored as-is, safely rendered as string

---

## Summary Checklist

- ✅ Health check endpoint responds
- ✅ Create user with valid data
- ✅ Create user with duplicate email (fails)
- ✅ Get all users
- ✅ Get specific user by ID
- ✅ Update user information
- ✅ Delete user (soft delete)
- ✅ Authentication required for all endpoints
- ✅ Invalid credentials rejected
- ✅ Invalid user ID handled
- ✅ Missing required fields rejected
- ✅ Email validation works
- ✅ Phone number validation works
