# 🏢 Employee Management System

A full-stack web application for managing employee records with modern UI/UX design and comprehensive CRUD operations.

## 🚀 Features

### 📊 Dashboard & UI
- **Modern Design**: Clean, professional interface built with TailwindCSS
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Theme**: Professional color scheme with excellent contrast
- **Navigation**: Intuitive sidebar navigation with active state indicators
- **Toast Notifications**: Real-time feedback for user actions (success/error messages)

### 👥 Employee Management
- **Add Employee**: Comprehensive form with validation for all employee details
- **Edit Employee**: Pre-filled forms for updating existing employee information
- **Delete Employee**: Safe deletion with confirmation modal to prevent accidents
- **View Employees**: Organized table view with all employee information
- **Employee Details**: Complete employee profiles with all relevant information

### 🔍 Advanced Search & Filtering
- **Global Search**: Search across name, email, and phone number fields
- **Department Filter**: Filter employees by department (HR, Engineering, Sales, Marketing)
- **Designation Filter**: Filter by job roles (Manager, Developer, Designer, Salesperson)
- **Combined Filters**: Use multiple filters simultaneously for precise results
- **Real-time Search**: Instant results as you type

### 📈 Sorting & Pagination
- **Smart Sorting**: Sort by name (alphabetical) or salary (numerical)
- **Ascending/Descending**: Toggle sort order with dropdown selection
- **Pagination**: Navigate through large datasets with page controls
- **Results Counter**: See total employees and current page information
- **Configurable Page Size**: Adjust number of results per page

### 🛡️ Data Validation & Security
- **Frontend Validation**: Immediate feedback on form inputs
- **Backend Validation**: Server-side validation using express-validator
- **Email Validation**: Ensures valid email format
- **Required Fields**: Prevents incomplete submissions
- **Data Sanitization**: Clean and secure data processing

### 🗄️ Database & Persistence
- **MongoDB Integration**: Reliable NoSQL database for scalable storage
- **Data Persistence**: All data survives server restarts
- **Schema Validation**: Mongoose schema ensures data consistency
- **Indexing**: Optimized queries for fast search and retrieval

## 🏗️ Project Structure

```
employee-management/
├── backend/                   # Node.js Express API
│   ├── controllers/          # Business logic handlers
│   │   ├── employeeController.js
│   │   └── employeeController-memory.js (for testing)
│   ├── models/              # Database schemas
│   │   ├── Employee.js
│   │   └── Employee-memory.js (for testing)
│   ├── routes/              # API endpoints
│   │   ├── employeeRoutes.js
│   │   ├── employeeRoutes-memory.js (for testing)
│   │   └── validation.js
│   ├── .env                 # Environment variables
│   ├── package.json         # Dependencies and scripts
│   ├── server.js           # Main server file (MongoDB)
│   └── server-memory.js    # Testing server (in-memory)
├── frontend/                # React application
│   ├── public/             # Static assets
│   │   └── index.html
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── Header.js
│   │   │   └── Sidebar.js
│   │   ├── pages/         # Application pages
│   │   │   ├── Dashboard.js
│   │   │   ├── AddEmployee.js
│   │   │   ├── EditEmployee.js
│   │   │   └── EmployeeList.js
│   │   ├── services/      # API communication
│   │   │   └── api.js
│   │   ├── App.js         # Main application component
│   │   ├── index.css      # Global styles (TailwindCSS)
│   │   └── index.js       # Application entry point
│   ├── package.json       # Frontend dependencies
│   ├── tailwind.config.js # TailwindCSS configuration
│   └── postcss.config.js  # PostCSS configuration
├── mongodb/               # Local MongoDB data
│   ├── data/             # Database files
│   └── log/              # MongoDB logs
└── README.md             # This file
```

## ⚙️ Technology Stack

### Backend
- **Runtime**: Node.js v18+
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Validation**: express-validator
- **CORS**: Cross-Origin Resource Sharing enabled
- **Environment**: dotenv for configuration management

### Frontend
- **Framework**: React 18+ with Hooks
- **Styling**: TailwindCSS for utility-first CSS
- **Routing**: React Router DOM for navigation
- **HTTP Client**: Axios for API requests
- **Notifications**: React Hot Toast for user feedback
- **Animations**: Framer Motion for smooth transitions

### Development Tools
- **Backend Dev Server**: Nodemon for auto-restart
- **Frontend Dev Server**: Create React App (Webpack)
- **Package Manager**: npm
- **Version Control**: Git

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v5 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **Git** - [Download here](https://git-scm.com/)

### Installation Steps

#### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd employee-management
```

#### 2. Setup Backend
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your configuration
# PORT=5001
# MONGO_URI=mongodb://localhost:27017/employee_management
```

#### 3. Setup MongoDB

**Option A: Local MongoDB (Recommended for Development)**
```bash
# Install MongoDB (Windows)
winget install MongoDB.Server

# Start MongoDB service
net start MongoDB

# Or start manually
mongod --dbpath ./mongodb/data --logpath ./mongodb/log/mongod.log
```

**Option B: MongoDB Atlas (Cloud)**
1. Visit [MongoDB Atlas](https://www.mongodb.com/atlas/database)
2. Create a free account and cluster
3. Get your connection string
4. Update `MONGO_URI` in `.env` file

#### 4. Setup Frontend
```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install

# Install additional UI dependencies if needed
npm install react-scripts
```

#### 5. Start the Application

**Start Backend** (Terminal 1):
```bash
cd backend
npm run dev
```
*Backend will start on http://localhost:5001*

**Start Frontend** (Terminal 2):
```bash
cd frontend
npm start
```
*Frontend will start on http://localhost:3001*

#### 6. Access the Application
Open your browser and navigate to:
- **Application**: http://localhost:3001
- **API Documentation**: http://localhost:5001/api/employees

## 📡 API Endpoints

### Employee Routes
| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| GET | `/api/employees` | Get all employees with filters | Query params |
| GET | `/api/employees/:id` | Get employee by ID | None |
| POST | `/api/employees` | Create new employee | Employee object |
| PUT | `/api/employees/:id` | Update employee | Employee object |
| DELETE | `/api/employees/:id` | Delete employee | None |

### Query Parameters (GET /api/employees)
- `search` - Search in name, email, phone
- `department` - Filter by department
- `designation` - Filter by designation
- `sortBy` - Sort field (name, salary)
- `order` - Sort order (asc, desc)
- `page` - Page number for pagination
- `limit` - Items per page

### Example API Calls
```javascript
// Get all employees
GET http://localhost:5001/api/employees

// Search employees
GET http://localhost:5001/api/employees?search=john&department=Engineering

// Create employee
POST http://localhost:5001/api/employees
{
  "name": "John Doe",
  "email": "john@company.com",
  "phone": "555-0123",
  "designation": "Developer",
  "department": "Engineering",
  "salary": 75000
}
```

## 🎨 UI Components & Pages

### Dashboard
- Welcome screen with navigation overview
- Quick stats and recent activity (future enhancement)

### Add Employee
- Form validation with real-time feedback
- Required field indicators
- Success/error notifications

### Employee List
- Sortable data table
- Search and filter controls
- Pagination controls
- Quick action buttons (Edit/Delete)

### Edit Employee
- Pre-populated form with existing data
- Same validation as Add Employee
- Cancel/Save options

## 🔧 Configuration Options

### Environment Variables (.env)
```bash
# Server Configuration
PORT=5001
NODE_ENV=development

# Database Configuration
MONGO_URI=mongodb://localhost:27017/employee_management

# CORS Configuration (if needed)
ALLOWED_ORIGINS=http://localhost:3001
```

### Frontend Configuration
- **Port**: Can be changed via `PORT` environment variable
- **API Base URL**: Update in `src/services/api.js`
- **TailwindCSS**: Customize in `tailwind.config.js`

## 🧪 Testing

### Backend Testing
```bash
# Run with in-memory storage (for testing)
cd backend
npm run dev-memory
```

### Manual Testing Checklist
- [ ] Add new employee with all fields
- [ ] Search functionality works
- [ ] Filter by department and designation
- [ ] Sort by name and salary (asc/desc)
- [ ] Edit existing employee
- [ ] Delete employee with confirmation
- [ ] Pagination works correctly
- [ ] Form validation prevents invalid data
- [ ] Toast notifications appear for all actions

## 🚀 Production Deployment

### Backend Deployment
1. **Environment Setup**
   ```bash
   NODE_ENV=production
   MONGO_URI=your-production-mongodb-uri
   PORT=5001
   ```

2. **Build & Start**
   ```bash
   npm install --production
   npm start
   ```

### Frontend Deployment
1. **Build for Production**
   ```bash
   cd frontend
   npm run build
   ```

2. **Serve Static Files**
   - Use nginx, Apache, or any static file server
   - Point to `build/` directory

### Deployment Platforms
- **Backend**: Heroku, DigitalOcean, AWS EC2, Railway
- **Database**: MongoDB Atlas, AWS DocumentDB
- **Frontend**: Netlify, Vercel, GitHub Pages

## 🛠️ Development Scripts

### Backend Scripts
```bash
npm start          # Start production server
npm run dev        # Start development server with MongoDB
npm run dev-memory # Start with in-memory storage (testing)
```

### Frontend Scripts
```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests (if configured)
npm run eject      # Eject from Create React App
```

## 🐛 Troubleshooting

### Common Issues

#### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB manually
mongod --dbpath ./mongodb/data --logpath ./mongodb/log/mongod.log
```

#### Port Already in Use
```bash
# Find process using port
netstat -ano | findstr :5001

# Kill process
taskkill /PID <process-id> /F
```

#### Node Modules Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### CORS Issues
- Ensure backend CORS is configured for frontend URL
- Check that API calls use correct backend URL

### Error Messages
- **"Failed to add employee"**: Check backend connection and MongoDB status
- **"Network Error"**: Verify backend is running on correct port
- **"Validation Error"**: Check required fields and data formats

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

Built with ❤️ by [Your Name]

## 🙏 Acknowledgments

- React team for the amazing framework
- TailwindCSS for beautiful styling utilities
- MongoDB for robust database solution
- Express.js for minimal web framework

---

**Happy Coding! 🚀**
