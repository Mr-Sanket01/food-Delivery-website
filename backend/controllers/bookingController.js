import Booking from '../modals/booking.js';
import validator from 'validator';

const isValidDate = (date) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00`);
  const [year, month, day] = date.split('-').map(Number);
  return !Number.isNaN(parsed.getTime())
    && parsed.getFullYear() === year
    && parsed.getMonth() + 1 === month
    && parsed.getDate() === day;
};
const isValidTime = (time) => /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
const isServiceTime = (time) => time >= '11:00' && time <= '22:00' && ['00', '30'].includes(time.slice(-2));

export const createBooking = async (req, res) => {
  try {
    const { customerName, email, phone, date, time, guests, occasion, specialRequest } = req.body;
    const guestCount = Number(guests);

    if (!customerName?.trim() || !email || !phone?.trim() || !date || !time) {
      return res.status(400).json({ message: 'Please complete all required booking details.' });
    }

    if (!validator.isEmail(email) || !isValidDate(date) || !isValidTime(time) || !isServiceTime(time)) {
      return res.status(400).json({ message: 'Please choose a valid date and a reservation time between 11:00 AM and 10:00 PM.' });
    }

    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 20) {
      return res.status(400).json({ message: 'Guest count must be between 1 and 20.' });
    }

    const requestedDateTime = new Date(`${date}T${time}:00`);
    if (requestedDateTime.getTime() <= Date.now()) {
      return res.status(400).json({ message: 'Please choose a future reservation time.' });
    }

    const booking = await Booking.create({
      user: req.user._id,
      customerName: customerName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      date,
      time,
      guests: guestCount,
      occasion,
      specialRequest,
    });

    res.status(201).json({
      message: 'Your table request has been sent for approval.',
      booking,
    });
  } catch (error) {
    console.error('createBooking error:', error);
    res.status(500).json({ message: 'Unable to create the table booking.' });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).sort({ date: 1, time: 1 }).lean();
    res.json(bookings);
  } catch (error) {
    console.error('getMyBookings error:', error);
    res.status(500).json({ message: 'Unable to load your bookings.' });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user._id });
    if (!booking) return res.status(404).json({ message: 'Booking not found.' });

    if (!['pending', 'approved'].includes(booking.status)) {
      return res.status(400).json({ message: 'This booking can no longer be cancelled.' });
    }

    booking.status = 'cancelled';
    await booking.save();
    res.json({ message: 'Your table booking has been cancelled.', booking });
  } catch (error) {
    console.error('cancelBooking error:', error);
    res.status(500).json({ message: 'Unable to cancel the booking.' });
  }
};

export const getAllBookings = async (_req, res) => {
  try {
    const bookings = await Booking.find({}).sort({ date: 1, time: 1, createdAt: -1 }).lean();
    res.json(bookings);
  } catch (error) {
    console.error('getAllBookings error:', error);
    res.status(500).json({ message: 'Unable to load table bookings.' });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const { status, adminNote } = req.body;
    if (!['approved', 'declined'].includes(status)) {
      return res.status(400).json({ message: 'A booking can only be approved or declined here.' });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found.' });

    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Cancelled bookings cannot be updated.' });
    }

    booking.status = status;
    if (typeof adminNote === 'string') booking.adminNote = adminNote.trim();
    await booking.save();

    res.json({ message: `Booking ${status}.`, booking });
  } catch (error) {
    console.error('updateBookingStatus error:', error);
    res.status(500).json({ message: 'Unable to update the booking.' });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found.' });
    res.json({ message: 'Booking deleted successfully.', id: req.params.id });
  } catch (error) {
    console.error('deleteBooking error:', error);
    res.status(500).json({ message: 'Unable to delete the booking.' });
  }
};

export const clearBookingHistory = async (_req, res) => {
  try {
    const result = await Booking.deleteMany({ status: { $in: ['cancelled', 'declined'] } });
    res.json({
      message: 'Booking history cleared successfully.',
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.error('clearBookingHistory error:', error);
    res.status(500).json({ message: 'Unable to clear booking history.' });
  }
};

export const deleteUserBooking = async (req, res) => {
  try {
    const booking = await Booking.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
      status: { $in: ['cancelled', 'declined'] },
    });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found or cannot be deleted.' });
    }
    res.json({ message: 'Booking removed from history.', id: req.params.id });
  } catch (error) {
    console.error('deleteUserBooking error:', error);
    res.status(500).json({ message: 'Unable to delete the booking.' });
  }
};

