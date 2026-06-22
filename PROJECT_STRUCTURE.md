# User Management System - Complete Project Structure

```
user-management-system/
│
├── config/
│   └── database.js                          # MongoDB connection configuration
│
├── models/
│   └── User.js                              # Mongoose User schema definition
│
├── middleware/
│   └── auth.js                              # Basic authentication middleware
│
├── routes/
│   └── userRoutes.js                        # CRUD API endpoints
│
├── server.js                                # Main Express server file
├── package.json                             # Project dependencies
├── .env                                     # Environment variables (DO NOT COMMIT)
├── .env.example                             # Example environment file
├── .gitignore                               # Git ignore file
│
├── README.md                                # Detailed documentation
├── QUICK_START.md                           # Quick start guide
├── TESTING.md                               # Testing guide with examples
├── PROJECT_STRUCTURE.md                     # This file
├── User-Management-API.postman_collection.json  # Postman collection for testing
│
└── node_modules/                            # npm dependencies (auto-generated)
```

## File Descriptions

### Core Application Files

#### `server.js`
The main Express application entry point.
- Initializes Express server
- Connects to MongoDB
- Sets up middleware (CORS, JSON parser)
- Defines routes
- Error handling
- Starts the server on specified PORT

**Start Command:** `npm start`

#### `config/database.js`
Handles MongoDB connection.
- Uses Mongoose for connection
- Reads connection string from `.env`
- Implements error handling
- Exits process if connection fails

#### `models/User.js`
Mongoose schema definition for users.
- Defines all user fields with validation rules
- Implements password hashing with bcryptjs
- Adds methods for password comparison
- Includes timestamps for created/updated dates

**Fields:**
- firstName (required, min 2 chars)
- lastName (required, min 2 chars)
- email (required, unique, email format)
- password (required, min 6 chars, hashed)
- phone (optional, 10 digits)
- address, city, state, zipCode, country (optional)
- isActive (default: true)

#### `middleware/auth.js`
Basic authentication middleware.
- Validates Authorization header
- Decodes Base64 credentials
- Checks against environment variables
- Returns 401 for invalid/missing auth

#### `routes/userRoutes.js`
All API endpoints (CRUD operations).

**Endpoints:**
- `GET /health` - Health check
- `POST /users` - Create user
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user (soft delete)

### Configuration Files

#### `package.json`
npm project configuration.
- Project metadata
- Dependencies (express, mongoose, bcryptjs, dotenv, cors)
- Dev dependencies (nodemon)
- Scripts (start, dev)

#### `.env`
Environment variables (NOT in version control).
```
MONGO_URI=mongodb://localhost:27017/user_management
PORT=5000
NODE_ENV=development
BASIC_AUTH_USERNAME=admin
BASIC_AUTH_PASSWORD=password123
```

#### `.env.example`
Template for `.env` file.
Shows all available environment variables with descriptions.

#### `.gitignore`
Tells Git which files to ignore.
- node_modules/
- .env
- .DS_Store
- *.log

### Documentation Files

#### `README.md`
Complete API documentation.
- Features overview
- Installation instructions
- Technology stack
- API endpoint documentation with examples
- Error responses
- Data validation rules
- Security features
- Troubleshooting guide

#### `QUICK_START.md`
Fast setup and testing guide.
- Installation (5 minutes)
- Quick test commands with cURL
- Postman setup
- Environment variables
- API endpoints summary
- Common troubleshooting

#### `TESTING.md`
Comprehensive testing guide.
- Test scenarios with expected responses
- Error test cases
- Postman test collection setup
- Validation test cases
- Performance testing
- Security testing
- Summary checklist

#### `PROJECT_STRUCTURE.md`
This file. Documents the project organization.

### Testing Files

#### `User-Management-API.postman_collection.json`
Postman collection for API testing.
- Pre-configured requests for all endpoints
- Authentication setup
- Sample request bodies
- Collection variables (baseUrl, username, password)
- Ready to import into Postman

**Usage:**
1. Open Postman
2. Import → Upload Files
3. Select this file
4. All requests are ready to use

## Installation & Startup

### 1. Install Dependencies
```bash
cd "d:\SyntecxHub\User Management System"
npm install
```

This installs:
- express ^4.18.2
- mongoose ^7.0.0
- bcryptjs ^2.4.3
- dotenv ^16.0.3
- cors ^2.8.5
- express-basic-auth ^1.2.1
- nodemon ^2.0.20 (dev)

### 2. Start MongoDB
```bash
mongod
```

Ensure MongoDB is running on localhost:27017 or update MONGO_URI in .env

### 3. Start the Server
```bash
npm start
```

Server runs on http://localhost:5000

## API Flow Diagram

```
Client Request
    ↓
Basic Auth Middleware (auth.js)
    ↓
Route Handler (userRoutes.js)
    ↓
MongoDB Query (User.js)
    ↓
Response
```

## Security Features

1. **Authentication**
   - Basic Auth on all endpoints
   - Credentials in Authorization header

2. **Password Security**
   - Hashed with bcryptjs (10 salt rounds)
   - Never sent in responses

3. **Data Validation**
   - Schema validation (Mongoose)
   - Email format validation
   - Phone number format validation
   - Required field validation

4. **Error Handling**
   - No sensitive data in error messages
   - Consistent error response format

5. **Data Protection**
   - Soft deletes (isActive flag)
   - Timestamps for audit trail
   - Email uniqueness constraint

## Development

### Development Mode with Auto-Reload
```bash
npm run dev
```

Uses nodemon to automatically restart server on file changes.

### Testing
Use the provided test files:
- `TESTING.md` - Detailed test cases
- `User-Management-API.postman_collection.json` - Postman tests

### Environment Variables
Create `.env` based on `.env.example`:
```bash
cp .env.example .env
```

Edit `.env` as needed for your environment.

## Deployment Considerations

Before deploying to production:

1. **Change Default Credentials**
   ```
   BASIC_AUTH_USERNAME=secure_username
   BASIC_AUTH_PASSWORD=secure_password
   ```

2. **Update MongoDB URI**
   - Use MongoDB Atlas or managed MongoDB service
   - Update MONGO_URI with production connection string

3. **Set Environment**
   ```
   NODE_ENV=production
   ```

4. **Use HTTPS**
   - Configure SSL/TLS certificates

5. **Add More Security**
   - Consider JWT authentication
   - Add rate limiting
   - Add request logging
   - Add monitoring

## Next Steps

1. ✅ Review project structure
2. ✅ Install dependencies
3. ✅ Start MongoDB
4. ✅ Run the server
5. 🧪 Test with Postman or cURL
6. 📖 Read detailed documentation in README.md
7. 🔒 Update credentials in .env
8. 🚀 Deploy to production

## Support

- **Quick questions:** See QUICK_START.md
- **API details:** See README.md
- **Testing:** See TESTING.md
- **Issues:** Check MongoDB connection and credentials in .env

---

Last Updated: 2024-01-15
Version: 1.0.0
