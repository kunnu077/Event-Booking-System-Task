const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');
const { body, validationResult } = require('express-validator');

// POST /bookings - Book tickets
router.post(
  '/',
  [
    body('event_id').isInt().withMessage('Event ID is required'),
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('mobile').notEmpty().withMessage('Mobile number is required'),
    body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { event_id, name, email, mobile, quantity } = req.body;

      // Check event availability
      const [events] = await pool.execute('SELECT * FROM events WHERE id = ?', [event_id]);
      
      if (events.length === 0) {
        return res.status(404).json({ message: 'Event not found' });
      }

      const event = events[0];

      if (event.available_seats < quantity) {
        return res.status(400).json({ 
          message: 'Not enough seats available',
          available: event.available_seats 
        });
      }

      // Calculate total amount
      const total_amount = event.price * quantity;

      // Create booking
      const [result] = await pool.execute(
        'INSERT INTO bookings (event_id, name, email, mobile, quantity, total_amount, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [event_id, name, email, mobile, quantity, total_amount, 'confirmed']
      );

      // Update available seats
      const newAvailable = event.available_seats - quantity;
      await pool.execute(
        'UPDATE events SET available_seats = ? WHERE id = ?',
        [newAvailable, event_id]
      );

      // Get booking details
      const [bookings] = await pool.execute('SELECT * FROM bookings WHERE id = ?', [result.insertId]);
      const booking = bookings[0];

      // Get updated event
      const [updatedEvents] = await pool.execute('SELECT * FROM events WHERE id = ?', [event_id]);
      const updatedEvent = updatedEvents[0];

      // Emit real-time updates
      req.io.emit('bookingCreated', booking);
      req.io.emit('eventUpdated', updatedEvent);

      res.status(201).json(booking);
    } catch (error) {
      console.error('Error creating booking:', error);
      res.status(500).json({ message: 'Error creating booking', error: error.message });
    }
  }
);

// GET /bookings - Get all bookings (for admin)
router.get('/', async (req, res) => {
  try {
    const [bookings] = await pool.execute(
      `SELECT b.*, e.title as event_title, e.location, e.date as event_date 
       FROM bookings b 
       JOIN events e ON b.event_id = e.id 
       ORDER BY b.booking_date DESC`
    );
    res.json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ message: 'Error fetching bookings', error: error.message });
  }
});

// GET /bookings/:id - Get booking details
router.get('/:id', async (req, res) => {
  try {
    const [bookings] = await pool.execute(
      `SELECT b.*, e.title as event_title, e.location, e.date as event_date, e.img as event_img
       FROM bookings b 
       JOIN events e ON b.event_id = e.id 
       WHERE b.id = ?`,
      [req.params.id]
    );
    
    if (bookings.length === 0) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json(bookings[0]);
  } catch (error) {
    console.error('Error fetching booking:', error);
    res.status(500).json({ message: 'Error fetching booking', error: error.message });
  }
});

module.exports = router;

