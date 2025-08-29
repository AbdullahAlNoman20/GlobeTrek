# 🚀 Travel Agency Server

A comprehensive backend server for managing travel packages, users, and tour guides. Built with Express.js, MySQL, and Google Gemini AI integration.

## ✨ Features

- **User Management**: Complete CRUD operations for user accounts with secure password hashing
- **Package Management**: Full travel package lifecycle management
- **Tour Guide System**: Tour guide information management
- **AI Integration**: Google Gemini AI-powered content generation
- **Search & Filtering**: Advanced package search capabilities
- **RESTful API**: Clean, well-documented REST endpoints
- **Error Handling**: Comprehensive error handling and logging
- **Security**: Password encryption, input validation, and CORS protection

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **Authentication**: bcryptjs for password hashing
- **AI Integration**: Google Generative AI (Gemini)
- **Environment**: dotenv for configuration management

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- Google Gemini API Key

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Travel-Agency-server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   DB_USER=your_mysql_username
   DB_PASS=your_mysql_password
   GEMINI_API_KEY=your_gemini_api_key
   PORT=5000
   ```

4. **Database Setup**
   - Ensure MySQL server is running
   - Create database named `project01`
   - Import the SQL schema from `SQL_CODE` folder

5. **Start the server**
   ```bash
   npm start
   ```

## 🌐 API Endpoints

### Health Check
- **GET** `/` - Server status and information

### User Management
- **GET** `/user_info` - Retrieve all users
- **POST** `/user_info` - Create new user
- **DELETE** `/user_info/:id` - Delete user by ID

### Tour Guide Management
- **GET** `/tour_guide_info` - Retrieve all tour guides

### Package Management
- **GET** `/package` - Retrieve all travel packages
- **GET** `/package_details/:p_id` - Get specific package details
- **POST** `/package` - Create new travel package
- **PUT** `/updated_package/:p_id` - Update existing package
- **DELETE** `/delete_package/:p_id` - Delete package
- **GET** `/update_package/:p_id` - Get package data for editing

### Search & Filtering
- **POST** `/search` - Search packages by season

### AI Integration
- **GET** `/prompt` - AI story generator form
- **POST** `/prompt` - Generate AI content

## 📊 Database Schema

The server expects the following MySQL tables:

### `user_info`
- `id` (Primary Key)
- `name`
- `email`
- `number`
- `gender`
- `role`
- `password` (hashed)
- `created_at`

### `package`
- `p_id` (Primary Key)
- `name`
- `description`
- `a_id` (Agency ID)
- `g_id` (Guide ID)
- `category`
- `season`
- `duration`
- `cost`
- `location`
- `emergency`
- `photo`

### `tour_guide_info`
- Guide information table structure

## 🔐 Security Features

- **Password Hashing**: All passwords are encrypted using bcryptjs
- **Input Validation**: Comprehensive validation for all user inputs
- **CORS Protection**: Cross-origin request handling
- **Error Handling**: Secure error responses without exposing sensitive information

## 📝 Usage Examples

### Creating a New User
```bash
curl -X POST http://localhost:5000/user_info \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepassword123",
    "number": "+1234567890",
    "gender": "male",
    "role": "customer"
  }'
```

### Creating a Travel Package
```bash
curl -X POST http://localhost:5000/package \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Paris Adventure",
    "description": "Explore the City of Light",
    "category": "Cultural",
    "season": "Spring",
    "duration": "7 days",
    "cost": 2500,
    "location": "Paris, France"
  }'
```

### Searching Packages by Season
```bash
curl -X POST http://localhost:5000/search \
  -H "Content-Type: application/json" \
  -d '{"season": "Summer"}'
```

## 🚨 Error Handling

The server provides consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 📈 Performance Features

- **Connection Pooling**: Efficient database connection management
- **Async/Await**: Modern JavaScript patterns for better performance
- **Graceful Shutdown**: Proper cleanup on server termination

## 🔧 Development

### Running in Development Mode
```bash
npm start
```

### File Structure
```
Travel-Agency-server/
├── server.js          # Main server file
├── package.json       # Dependencies and scripts
├── .env              # Environment variables
├── SQL_CODE/         # Database schema files
└── README.md         # This documentation
```

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Verify MySQL server is running
   - Check database credentials in `.env`
   - Ensure database `project01` exists

2. **Port Already in Use**
   - Change PORT in `.env` file
   - Kill existing process using the port

3. **Missing Dependencies**
   - Run `npm install` to install all packages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add comprehensive comments
5. Test thoroughly
6. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 📞 Support

For support and questions, please contact the development team.

---

**Version**: 2.0.0  
**Last Updated**: January 2024  
**Maintained by**: Travel Agency Development Team 