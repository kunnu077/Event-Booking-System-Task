const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');
const { authenticateAdmin } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

// GET /events - List all events with search and filter
router.get('/', async (req, res) => {
  try {
    const { search, location, date } = req.query;
    let query = 'SELECT * FROM events WHERE 1=1';
    const params = [];

    if (search) {
      query += ' AND (title LIKE ? OR description LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm);
    }

    if (location) {
      query += ' AND location LIKE ?';
      params.push(`%${location}%`);
    }

    if (date) {
      query += ' AND DATE(date) = ?';
      params.push(date);
    }

    query += ' ORDER BY date ASC';

    const [events] = await pool.execute(query, params);
    res.json(events);
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({ message: 'Error fetching events', error: error.message });
  }
});

// GET /events/:id - Get event details
router.get('/:id', async (req, res) => {
  try {
    const [events] = await pool.execute('SELECT * FROM events WHERE id = ?', [req.params.id]);
    
    if (events.length === 0) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json(events[0]);
  } catch (error) {
    console.error('Error fetching event:', error);
    res.status(500).json({ message: 'Error fetching event', error: error.message });
  }
});

// POST /events - Create event (admin only)
router.post(
  '/',
  authenticateAdmin,
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('location').notEmpty().withMessage('Location is required'),
    body('date').notEmpty().withMessage('Date is required'),
    body('total_seats').isInt({ min: 1 }).withMessage('Total seats must be a positive integer'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { title, description, location, date, total_seats, price, img } = req.body;
      const available_seats = total_seats;

      const [result] = await pool.execute(
        'INSERT INTO events (title, description, location, date, total_seats, available_seats, price, img) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [title, description, location, date, total_seats, available_seats, price, img || null]
      );

      const [newEvent] = await pool.execute('SELECT * FROM events WHERE id = ?', [result.insertId]);
      
      // Emit real-time update
      req.io.emit('eventCreated', newEvent[0]);

      res.status(201).json(newEvent[0]);
    } catch (error) {
      console.error('Error creating event:', error);
      res.status(500).json({ message: 'Error creating event', error: error.message });
    }
  }
);

// PUT /events/:id - Update event (admin only)
router.put(
  '/:id',
  authenticateAdmin,
  [
    body('title').optional().notEmpty().withMessage('Title cannot be empty'),
    body('total_seats').optional().isInt({ min: 1 }).withMessage('Total seats must be a positive integer'),
    body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { title, description, location, date, total_seats, price, img } = req.body;
      const updates = [];
      const params = [];

      if (title) { updates.push('title = ?'); params.push(title); }
      if (description !== undefined) { updates.push('description = ?'); params.push(description); }
      if (location) { updates.push('location = ?'); params.push(location); }
      if (date) { updates.push('date = ?'); params.push(date); }
      if (price !== undefined) { updates.push('price = ?'); params.push(price); }
      if (img !== undefined) { updates.push('img = ?'); params.push(img); }
      if (total_seats !== undefined) {
        // Calculate new available_seats based on bookings
        const [bookings] = await pool.execute(
          'SELECT SUM(quantity) as booked FROM bookings WHERE event_id = ? AND status = "confirmed"',
          [req.params.id]
        );
        const booked = bookings[0].booked || 0;
        const newAvailable = Math.max(0, total_seats - booked);
        updates.push('total_seats = ?'); params.push(total_seats);
        updates.push('available_seats = ?'); params.push(newAvailable);
      }

      if (updates.length === 0) {
        return res.status(400).json({ message: 'No fields to update' });
      }

      params.push(req.params.id);
      await pool.execute(
        `UPDATE events SET ${updates.join(', ')} WHERE id = ?`,
        params
      );

      const [updatedEvent] = await pool.execute('SELECT * FROM events WHERE id = ?', [req.params.id]);
      
      // Emit real-time update
      req.io.emit('eventUpdated', updatedEvent[0]);

      res.json(updatedEvent[0]);
    } catch (error) {
      console.error('Error updating event:', error);
      res.status(500).json({ message: 'Error updating event', error: error.message });
    }
  }
);

// DELETE /events/:id - Delete event (admin only)
router.delete('/:id', authenticateAdmin, async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM events WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Emit real-time update
    req.io.emit('eventDeleted', { id: parseInt(req.params.id) });

    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Error deleting event:', error);
    res.status(500).json({ message: 'Error deleting event', error: error.message });
  }
});

module.exports = router;

