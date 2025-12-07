# Quick Start Guide

## Prerequisites Check
- ✅ Node.js installed (v14+)
- ✅ MySQL installed and running
- ✅ npm or yarn package manager

## Step-by-Step Setup

### 1. Database Setup
```sql
-- Open MySQL and run:
CREATE DATABASE event_booking;
```

### 2. Backend Setup
```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
# Update with your MySQL credentials:
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=event_booking
# PORT=5000
# JWT_SECRET=your_secret_key_here

# Start backend server
npm run dev
```

The backend will automatically create all necessary tables on first run.

### 3. Create Admin Account
```bash
# Using curl (or Postman):
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'
```

### 4. Frontend Setup
```bash
# Open a new terminal, navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start frontend server
npm run dev
```

### 5. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Admin Login: http://localhost:3000/admin/login

## First Steps After Setup

1. **Login as Admin**
   - Go to http://localhost:3000/admin/login
   - Use the credentials you created

2. **Create Your First Event**
   - Click "Create Event" in the admin dashboard
   - Fill in event details
   - Save the event

3. **Test the Booking Flow**
   - Go to http://localhost:3000/events
   - Click on an event
   - Click "Book Now"
   - Fill in the booking form
   - Complete the booking

## Troubleshooting

### Backend won't start
- Check MySQL is running
- Verify database credentials in `.env`
- Ensure port 5000 is not in use

### Frontend won't start
- Check if backend is running
- Verify port 3000 is not in use
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

### Database connection errors
- Verify MySQL is running: `mysql -u root -p`
- Check database exists: `SHOW DATABASES;`
- Verify credentials in `.env` file

### Socket.IO connection issues
- Ensure backend is running
- Check CORS settings in `server.js`
- Verify Socket.IO URL in frontend `.env`

## Development Commands

### Backend
```bash
npm run dev    # Start with nodemon (auto-reload)
npm start      # Start production server
```

### Frontend
```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run preview # Preview production build
```

## Production Deployment

1. Build frontend: `cd frontend && npm run build`
2. Set production environment variables
3. Use PM2 or similar for Node.js process management
4. Configure reverse proxy (nginx) for frontend
5. Set up SSL certificates

## Support

For issues or questions, check the main README.md file for detailed documentation.

