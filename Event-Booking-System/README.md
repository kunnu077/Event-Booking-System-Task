# Event Booking System

A complete event booking application built with MERN stack (MySQL instead of MongoDB) featuring real-time seat availability, animated UI, and comprehensive admin dashboard.

## Features

### User Features
- Browse upcoming events with search and filter functionality
- Filter events by location and date
- View detailed event information with Google Maps integration
- Real-time seat availability updates
- Smooth booking flow with animated forms
- Success screen with confetti animation and downloadable QR code tickets

### Admin Features
- Secure admin authentication
- Create, update, and delete events
- View all bookings and revenue statistics
- Real-time dashboard updates

### Advanced Features
- Real-time seat availability using Socket.IO
- Beautiful animations using Framer Motion
- Parallax effects on landing page
- Responsive design with Tailwind CSS
- QR code generation for tickets

## Technology Stack

### Backend
- Node.js
- Express.js
- MySQL
- Socket.IO
- JWT Authentication

### Frontend
- React.js
- Vite
- Tailwind CSS
- Framer Motion
- Socket.IO Client
- React Router
- QR Code React
- React Confetti

## Project Structure

```
Event-Booking-System/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── events.js
│   │   ├── bookings.js
│   │   └── auth.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── EventsPage.jsx
│   │   │   ├── EventDetailsPage.jsx
│   │   │   ├── BookingPage.jsx
│   │   │   ├── BookingSuccessPage.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## Database Schema

### Events Table
- `id` (INT, PK, AUTO_INCREMENT)
- `title` (VARCHAR)
- `description` (TEXT)
- `location` (VARCHAR)
- `date` (DATETIME)
- `total_seats` (INT)
- `available_seats` (INT)
- `price` (DECIMAL)
- `img` (VARCHAR)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### Bookings Table
- `id` (INT, PK, AUTO_INCREMENT)
- `event_id` (INT, FK)
- `name` (VARCHAR)
- `email` (VARCHAR)
- `mobile` (VARCHAR)
- `quantity` (INT)
- `total_amount` (DECIMAL)
- `booking_date` (DATETIME)
- `status` (ENUM: 'confirmed', 'cancelled')
- `created_at` (TIMESTAMP)

### Admins Table
- `id` (INT, PK, AUTO_INCREMENT)
- `username` (VARCHAR, UNIQUE)
- `password` (VARCHAR, HASHED)
- `created_at` (TIMESTAMP)

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v8 or higher)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=event_booking
PORT=5000
JWT_SECRET=your_secret_key_here
```

5. Create MySQL database:
```sql
CREATE DATABASE event_booking;
```

6. Start the server:
```bash
npm run dev
```

The backend will automatically create tables on first run.

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional, defaults are set):
```
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm run dev
```

## API Endpoints

### Events
- `GET /api/events` - List all events (supports query params: search, location, date)
- `GET /api/events/:id` - Get event details
- `POST /api/events` - Create event (admin only)
- `PUT /api/events/:id` - Update event (admin only)
- `DELETE /api/events/:id` - Delete event (admin only)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get all bookings (admin)
- `GET /api/bookings/:id` - Get booking details

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Create admin account (for initial setup)

## Creating Admin Account

To create an admin account, make a POST request to `/api/auth/register`:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

## Running the Application

1. Start MySQL server
2. Start backend server: `cd backend && npm run dev`
3. Start frontend server: `cd frontend && npm run dev`
4. Open browser: `http://localhost:3000`

## Features in Detail

### Real-time Updates
- Uses Socket.IO for real-time seat availability updates
- Events update automatically when bookings are made
- Admin dashboard shows live booking statistics

### Animations
- Landing page with parallax scrolling effects
- Framer Motion animations throughout the app
- Smooth transitions and hover effects
- Confetti animation on successful booking

### Booking Flow
1. Browse events on the events page
2. Click on an event to view details
3. Click "Book Now" to start booking
4. Fill in booking form with validation
5. Confirm booking
6. View success page with QR code ticket

### Admin Dashboard
1. Login at `/admin/login`
2. View statistics (total events, bookings, revenue)
3. Create new events
4. Edit existing events
5. Delete events
6. View all bookings

## Notes

- **Google Maps**: The app works without a Google Maps API key by default (shows "Open in Google Maps" button). To enable embedded maps, add `VITE_GOOGLE_MAPS_API_KEY` to your frontend `.env` file. Get your API key from [Google Cloud Console](https://console.cloud.google.com/google/maps-apis).
- The application uses JWT tokens for admin authentication stored in localStorage.
- Socket.IO connections are automatically established when pages load.

## License

This project is open source and available under the MIT License.

