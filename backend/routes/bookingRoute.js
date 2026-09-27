import express from 'express';
import authMiddleware from '../middleware/auth.js';
import {
  cancelBooking,
  clearBookingHistory,
  createBooking,
  deleteBooking,
  deleteUserBooking,
  getAllBookings,
  getMyBookings,
  updateBookingStatus,
} from '../controllers/bookingController.js';

const bookingRouter = express.Router();

// The admin dashboard uses its own application, matching the existing order-management routes.
bookingRouter.get('/getall', getAllBookings);
bookingRouter.put('/getall/:id', updateBookingStatus);
bookingRouter.delete('/getall/clear-history', clearBookingHistory);
bookingRouter.delete('/getall/:id', deleteBooking);

bookingRouter.use(authMiddleware);
bookingRouter.post('/', createBooking);
bookingRouter.get('/', getMyBookings);
bookingRouter.put('/:id/cancel', cancelBooking);
bookingRouter.delete('/:id', deleteUserBooking);

export default bookingRouter;
