const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./src/config/db');
const passport = require('passport');
dotenv.config();
require('./src/config/passport')(passport);
connectDB();
// --- FIX: Import http and socket.io ---
const http = require('http'); 
const { Server } = require('socket.io');

// --- Your Route Imports ---
const reportRoutes = require('./src/routes/reportRoutes');
const alertRoutesSetup = require('./src/routes/alertRoutes');
const authRoutes = require('./src/routes/authRoutes');
const adminRoutes = require('./src/routes/adminRoutes');
const dataRoutes = require('./src/routes/dataRoutes');
const climateRoutes=require('./src/routes/climateDashboardRoutes');
const recordRoutes=require('./src/routes/recordRoutes');
const aboutRoutes=require('./src/routes/aboutRoutes');

// --- Create Express App ---
const app = express();

// --- FIX: Create the HTTP server from the Express app ---
const server = http.createServer(app);

// --- FIX: Initialize Socket.io using the new 'server' ---
const io = new Server(server, {
  cors: {
    origin:process.env.FRONTEND_URL, // Your React app's URL
    methods: ["GET", "POST"]
  }
});

// --- Middleware ---
app.use(cors());
app.use(express.json());
app.use(passport.initialize());

// --- API Routes ---
app.get('/', (req, res) => {
  res.send('FlaunaFlux API is running...');
});

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/data', dataRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/climate', climateRoutes );
app.use('/api/records', recordRoutes);
app.use('/api/alerts', alertRoutesSetup(io));
app.use('/api/about', aboutRoutes);
// --- Socket.io Connection Logic (Good Practice) ---
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);
  
  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

// --- Start Server ---
const PORT = process.env.PORT || 5000;

// --- FIX: Use server.listen() INSTEAD of app.listen() ---
server.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);