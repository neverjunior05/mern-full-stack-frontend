# MERN Stack CRUD Application

A full-stack CRUD (Create, Read, Update, Delete) application built with the MERN stack - MongoDB, Express.js, React.js, and Node.js. This application provides a clean, modern interface for managing items with real-time updates, filtering, and search functionality.

![MERN Stack](https://img.shields.io/badge/MERN-Stack-green)
![React](https://img.shields.io/badge/React-19.0+-blue)
![Express](https://img.shields.io/badge/Express-4.18+-orange)
![MongoDB](https://img.shields.io/badge/MongoDB-8.0+-brightgreen)

---

## Features

### Core Features
- **Create** - Add new items with title, description, and category
- **Read** - View all items in a responsive card layout
- **Update** - Edit existing items through an intuitive modal
- **Delete** - Remove items with confirmation dialog
- **Toggle Status** - Mark items as completed/pending with one click

### Advanced Features
- **Real-time Search** - Filter items by title and description
- **Category Filter** - Filter by existing categories
- **Status Filter** - View completed, pending, or all items
- **Statistics** - View total, completed, and pending item counts
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Loading States** - Skeleton loaders for better UX
- **Toast Notifications** - Success and error feedback
- **Keyboard Support** - ESC key to close modals

---

## Technologies Used

### Frontend
- **React 19** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Development Tools
- **Nodemon** - Auto-restart server on changes
- **ES Modules** - Modern JavaScript module system

---

## Project Structure

```
mern-crud-app/
├── src/                          # Frontend React application
│   ├── components/               # React components
│   │   ├── ItemForm.tsx         # Form for creating/editing items
│   │   ├── ItemList.tsx         # Grid layout for item cards
│   │   ├── ItemCard.tsx         # Individual item display
│   │   ├── EditModal.tsx        # Modal for editing items
│   │   └── SearchBar.tsx        # Search and filter controls
│   ├── services/                # API service layer
│   │   └── api.ts               # Axios configuration & API calls
│   ├── types/                   # TypeScript type definitions
│   │   └── Item.ts              # Item type interfaces
│   ├── App.tsx                  # Main application component
│   ├── main.tsx                 # Application entry point
│   ├── index.css                # Global styles
│   └── vite-env.d.ts            # Vite environment types
├── server/                       # Backend Express application
│   ├── config/
│   │   └── db.js                # MongoDB connection configuration
│   ├── controllers/
│   │   └── itemController.js    # Business logic for items
│   ├── models/
│   │   └── Item.js              # Mongoose schema definition
│   ├── routes/
│   │   └── items.js             # API route definitions
│   ├── server.js                # Express server entry point
│   ├── package.json             # Server dependencies
│   └── .env.example             # Example environment variables
├── .env.example                  # Frontend environment example
├── index.html                    # HTML entry point
├── package.json                  # Frontend dependencies
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript configuration
└── README.md                    # This file
```

---

## Installation

### Prerequisites
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** - Either:
  - [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (cloud - recommended for beginners)
  - [Local MongoDB](https://www.mongodb.com/try/download/community) (local installation)

### Step 1: Clone and Navigate

```bash
git clone <repository-url>
cd mern-crud-app
```

### Step 2: Install Frontend Dependencies

```bash
npm install
```

### Step 3: Install Backend Dependencies

```bash
cd server
npm install
cd ..
```

### Step 4: Environment Variables

#### Frontend (.env)
Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and set:
```env
VITE_API_URL=http://localhost:5000/api
```

#### Backend (server/.env)
Create a `.env` file in the `server/` directory:

```bash
cp server/.env.example server/.env
```

Edit `server/.env` and set your MongoDB connection string:

```env
# For MongoDB Atlas (replace with your credentials)
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/mern-crud?retryWrites=true&w=majority

# For local MongoDB
MONGO_URI=mongodb://localhost:27017/mern-crud

PORT=5000
CLIENT_URL=http://localhost:5173
```

**Getting MongoDB Atlas Connection String:**
1. Sign up/login at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Click "Connect" → "Drivers" → "Node.js"
4. Copy the connection string
5. Replace `<username>`, `<password>`, and `<cluster>` with your values
6. **Important**: Add your IP to the Network Access whitelist or use `0.0.0.0/0` for development

---

## Running the Application

### Development Mode

You need to run both the frontend and backend simultaneously.

#### Terminal 1 - Backend Server
```bash
cd server
npm run dev
```
The server will start on `http://localhost:5000`

#### Terminal 2 - Frontend
```bash
npm run dev
```
The frontend will start on `http://localhost:5173`

### Production Build

#### Build Frontend
```bash
npm run build
```

#### Start Production Server
```bash
cd server
npm start
```

---

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Get All Items
```http
GET /api/items
```

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| search | string | Search in title and description |
| category | string | Filter by category |
| completed | boolean | Filter by completion status |

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

#### Get Single Item
```http
GET /api/items/:id
```

#### Create Item
```http
POST /api/items
```

**Body:**
```json
{
  "title": "Required string (max 100 chars)",
  "description": "Optional string (max 500 chars)",
  "category": "Optional string (default: 'General')",
  "completed": "Optional boolean (default: false)"
}
```

#### Update Item
```http
PUT /api/items/:id
```

**Body:** Same as Create (all fields optional)

#### Delete Item
```http
DELETE /api/items/:id
```

#### Toggle Completion Status
```http
PATCH /api/items/:id/toggle
```

#### Get All Categories
```http
GET /api/items/categories/all
```

#### Health Check
```http
GET /api/health
```

---

## MongoDB Setup Guide

### Option 1: MongoDB Atlas (Cloud - Recommended)

1. **Create Account**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for free account

2. **Create Cluster**
   - Click "Build a Cluster"
   - Choose "FREE" (M0 Sandbox)
   - Select a cloud provider and region close to you
   - Click "Create Cluster"

3. **Configure Security**
   - **Database Access**: Create a database user with username and password
   - **Network Access**: 
     - Click "Add IP Address"
     - Choose "Allow Access from Anywhere" (0.0.0.0/0) for development
     - Or add your specific IP address for better security

4. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Drivers"
   - Select "Node.js" and copy the connection string
   - Replace `<password>` with your database user's password
   - Replace `<dbname>` with `mern-crud` or your preferred name

### Option 2: Local MongoDB

1. **Install MongoDB Community Edition**
   - [Download](https://www.mongodb.com/try/download/community) for your OS
   - Follow installation instructions

2. **Start MongoDB Service**
   ```bash
   # macOS (using Homebrew)
   brew services start mongodb-community

   # Windows (as service)
   net start MongoDB

   # Linux
   sudo systemctl start mongod
   ```

3. **Set Connection String**
   ```env
   MONGO_URI=mongodb://localhost:27017/mern-crud
   ```

---

## Future Improvements

- [ ] **Authentication** - User accounts with JWT
- [ ] **Pagination** - For handling large datasets
- [ ] **Drag & Drop** - Reorder items
- [ ] **Dark Mode** - Theme switching
- [ ] **Export/Import** - CSV/JSON data export
- [ ] **Image Uploads** - Attach images to items
- [ ] **Due Dates** - Calendar integration
- [ ] **Sorting** - Sort by date, title, category
- [ ] **Bulk Actions** - Delete multiple items
- [ ] **Undo Delete** - Restore deleted items
- [ ] **Real-time Updates** - Socket.io for live collaboration
- [ ] **Docker** - Containerization for easy deployment

---

## Troubleshooting

### Frontend Issues

**Error: Cannot connect to backend**
- Ensure backend server is running on port 5000
- Check `VITE_API_URL` in your `.env` file
- Verify CORS is properly configured in `server.js`

**Error: Module not found**
- Run `npm install` to ensure all dependencies are installed
- Check for typos in import paths

### Backend Issues

**Error: MongoDB connection failed**
- Verify your `MONGO_URI` is correct
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure MongoDB service is running (for local)
- Check firewall settings

**Error: Port already in use**
- Change `PORT` in your `.env` file
- Or kill the process using port 5000:
  ```bash
  # macOS/Linux
  lsof -ti:5000 | xargs kill -9
  
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```

### CORS Errors
- Ensure `CLIENT_URL` in `server/.env` matches your frontend URL
- Default frontend URL is `http://localhost:5173`

### MongoDB Atlas Issues

**IP Whitelist Error**
```
MongooseServerSelectionError: connection timed out
```
- Go to MongoDB Atlas → Network Access
- Add `0.0.0.0/0` for development (allows all IPs)
- Or add your specific IP address

**Authentication Error**
```
MongoServerError: bad auth: Authentication failed
```
- Verify username and password in connection string
- Ensure database user exists in Database Access
- URL-encode special characters in password

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## Support

If you found this project helpful, please give it a ⭐ on GitHub!

For questions or issues, please open an issue on the repository.

---

**Happy Coding! 🚀**
# mern-full-stack-frontend
