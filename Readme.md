# Vervana Form Backend API

A Node.js/Express backend API for managing student registration for the Vervana event. This API handles user registration with validation and MongoDB integration.

## 🎯 Features

- Student registration with form validation
- MongoDB database integration for data persistence
- CORS enabled for frontend integration
- Environment-based configuration
- RESTful API design
- Error handling and validation

## 📁 Project Structure

```
Backend API/
├── server.js                 # Main server entry point
├── package.json             # Project dependencies
├── .env                     # Environment variables (not included)
├── Controller/
│   └── vervana.js          # Registration controller logic
├── Models/
│   └── Registration.js      # Mongoose schema for user registration
└── Routes/
    └── vervana.js          # API routes
```

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)
- MongoDB Atlas account or local MongoDB installation

## 🚀 Installation

1. **Clone or download the project**
   ```bash
   cd "Vervana Form/Backend API"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file** in the root directory with the following variables:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
   ```

## 🏃 Running the Server

Start the development server:
```bash
npm start
```

The server will run on the port specified in your `.env` file (default: 5000).

## 📡 API Endpoints

### POST /api/vervana/register

Register a new student in the Vervana event.

**Request Body:**
```json
{
  "name": "Sumit Maurya",
  "email": "student@example.com",
  "schno": 25116011206,
  "rollno": "25J008",
  "section": "J",
  "branch": "Mechanical Engineering",
  "mobno": 8887800225,
  "whatno": 8887800225
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "_id": "...",
    "name": "Sumit Maurya",
    "email": "student@example.com",
    ...
  }
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "message": "Error message describing the issue"
}
```

## 📊 Database Schema

### UserRegistration Model

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | String | ✓ | Student's full name |
| email | String | ✓ | Student's email address |
| schno | Number | ✓ | School/Institution number |
| rollno | String | ✓ | Roll number |
| section | String | ✓ | Class section |
| branch | String | ✓ | Branch/Department |
| mobno | Number | ✓ | Mobile number |
| whatno | Number | ✓ | WhatsApp number |

## 🛠️ Dependencies

- **express** (v5.2.1) - Web framework
- **mongoose** (v9.9.4) - MongoDB object modeling
- **cors** (v2.8.6) - Cross-Origin Resource Sharing
- **dotenv** (v17.4.2) - Environment variables management

## 🌐 Deployment

This API is deployed on **Render** and can be accessed at:
```
https://vervanaregistration.onrender.com/api/vervana/register
```

## 📝 Example Request

```bash
curl -X POST https://vervanaregistration.onrender.com/api/vervana/register \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Sumit Maurya",
    "email":"gaurav@gmail.com",
    "schno":25116011206,
    "rollno":"25J008",
    "section":"J",
    "branch":"Mechanical Engineering",
    "mobno":8887800225,
    "whatno":"8887800225"
  }'
```

## 🤝 Contributing

Feel free to submit issues and enhancement requests.

## 📄 License

ISC

## 👤 Author

Sumit Maurya

---

**Note:** Make sure to keep your `.env` file secure and never commit it to version control.