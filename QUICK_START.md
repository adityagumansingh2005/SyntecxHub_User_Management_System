# Quick Start Guide

## Installation & Setup (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Ensure MongoDB is Running
```bash
mongod
```

Or update `.env` if using a different MongoDB URI.

### 3. Start the Server
```bash
npm start
```

The server will start on `http://localhost:5000`

---

## Quick Test Commands

### Test with cURL

#### Health Check
```bash
curl http://localhost:5000/api/health
```

#### Create User (with authentication)
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "secure123"
  }'
```

The Basic Auth header value `YWRtaW46cGFzc3dvcmQxMjM=` is base64 encoded `admin:password123`

#### Get All Users
```bash
curl -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  http://localhost:5000/api/users
```

#### Get User by ID
```bash
curl -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  http://localhost:5000/api/users/[USER_ID]
```

#### Update User
```bash
curl -X PUT http://localhost:5000/api/users/[USER_ID] \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  -d '{
    "firstName": "Jane",
    "phone": "9876543210"
  }'
```

#### Delete User
```bash
curl -X DELETE \
  -H "Authorization: Basic YWRtaW46cGFzc3dvcmQxMjM=" \
  http://localhost:5000/api/users/[USER_ID]
```

---

## Test with Postman

### Import Collection
1. Open Postman
2. Click **Import** → **Upload Files**
3. Select `User-Management-API.postman_collection.json`

### Set Variables
1. Open the collection
2. Click **Variables** tab
3. Set:
   - `baseUrl`: http://localhost:5000
   - `username`: admin
   - `password`: password123
   - `userId`: (leave empty, will be set after creating user)

### Run Requests
- All requests in the collection have authentication pre-configured
- Use the provided sample requests to test each endpoint

---

## Environment Variables

Edit `.env` to customize:

```env
# MongoDB connection
MONGO_URI=mongodb://localhost:27017/user_management

# Server port
PORT=5000

# Basic Auth credentials
BASIC_AUTH_USERNAME=admin
BASIC_AUTH_PASSWORD=password123
```

---

## Default Credentials

- **Username**: `admin`
- **Password**: `password123`

Change these in `.env` file for production!

---

## API Endpoints Summary

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| GET | `/` | No | API info & documentation |
| GET | `/api/health` | Yes | Health check |
| POST | `/api/users` | Yes | Create user |
| GET | `/api/users` | Yes | Get all users |
| GET | `/api/users/:id` | Yes | Get user by ID |
| PUT | `/api/users/:id` | Yes | Update user |
| DELETE | `/api/users/:id` | Yes | Delete user |

---

## Troubleshooting

### MongoDB Not Connecting?
- Start MongoDB: `mongod`
- Check `MONGO_URI` in `.env`
- Verify MongoDB is running on port 27017

### Port Already in Use?
- Change `PORT` in `.env`
- Or kill process: `lsof -ti:5000 | xargs kill -9` (Mac/Linux)

### Authentication Error?
- Ensure Basic Auth is included in request header
- Format: `Authorization: Basic base64(username:password)`

---

## Next Steps

1. ✅ API is running and tested
2. 📚 Read [README.md](README.md) for detailed documentation
3. 🔐 Update default credentials in `.env`
4. 🚀 Deploy to production
5. 🔄 Add JWT authentication (optional)
6. 📧 Add email verification (optional)

---

## Support

For issues or questions, refer to the detailed documentation in [README.md](README.md)
