import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiCalendar, FiClock, FiUsers, FiPhone, FiMail, FiXCircle, FiCheckCircle, FiAlertCircle, FiTrash2 } from 'react-icons/fi';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { API_BASE_URL } from '../../config.js';

const statusDetails = {
  pending: { label: 'Awaiting approval', className: 'bg-amber-500/15 text-amber-300 border-amber-400/30', icon: FiAlertCircle },
  approved: { label: 'Confirmed', className: 'bg-green-500/15 text-green-300 border-green-400/30', icon: FiCheckCircle },
  declined: { label: 'Unavailable', className: 'bg-red-500/15 text-red-300 border-red-400/30', icon: FiXCircle },
  cancelled: { label: 'Cancelled', className: 'bg-slate-500/15 text-slate-300 border-slate-400/30', icon: FiXCircle },
};

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState('');
  const [deletingId, setDeletingId] = useState('');

  const loadBookings = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/api/bookings`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('authToken')}` },
      });
      setBookings(response.data);
      setError('');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'We could not load your table bookings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadBookings(); }, []);

  const cancelBooking = async (id) => {
    if (!window.confirm('Cancel this table booking?')) return;
    setCancellingId(id);
    try {
      const response = await axios.put(`${API_BASE_URL}/api/bookings/${id}/cancel`, {}, {
        headers: { Authorization: `Bearer ${localStorage.getItem('authToken')}` },
      });
      setBookings((current) => current.map((booking) => booking._id === id ? response.data.booking : booking));
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'We could not cancel this booking.');
    } finally {
      setCancellingId('');
    }
  };

  const deleteBooking = async (id) => {
    if (!window.confirm('Delete this booking from your history?')) return;
    setDeletingId(id);
    try {
      await axios.delete(`${API_BASE_URL}/api/bookings/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('authToken')}` },
      });
      setBookings((current) => current.filter((booking) => booking._id !== id));
      setError('');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Could not delete booking from history.');
    } finally {
      setDeletingId('');
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-br from-[#1a120b] via-[#2a1e14] to-[#3e2b1d] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Link to="/" className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-amber-300 transition hover:text-amber-100"><FiArrowLeft /> Back to home</Link>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-300"><FiCalendar /> Your dining plans</span><h1 className="mt-4 text-4xl font-bold text-amber-50">My table bookings</h1><p className="mt-2 text-amber-100/65">Track staff approval for every reservation request.</p></div>
            <Link to="/book-table" className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 px-5 py-3 font-bold text-[#2D1B0E] transition hover:shadow-lg hover:shadow-amber-500/25"><FiCalendar /> Book another table</Link>
          </div>

          {error && <div role="alert" className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-red-500/30 bg-red-900/20 px-4 py-3 text-red-200"><span>{error}</span><button onClick={loadBookings} className="font-semibold underline">Try again</button></div>}

          {loading ? <div className="py-24 text-center text-lg text-amber-200">Loading your bookings…</div> : bookings.length === 0 ? (
            <div className="rounded-3xl border border-amber-500/20 bg-[#4b3b3b]/80 px-6 py-20 text-center shadow-xl"><FiCalendar className="mx-auto mb-4 text-5xl text-amber-400/70" /><h2 className="text-2xl font-bold text-amber-50">No table bookings yet</h2><p className="mx-auto mt-3 max-w-md text-amber-100/60">When you are ready to dine in, send a table request and we’ll take care of the rest.</p><Link to="/book-table" className="mt-7 inline-flex rounded-xl border border-amber-400/50 px-5 py-3 font-semibold text-amber-300 transition hover:bg-amber-400/10">Reserve a table</Link></div>
          ) : (
            <div className="grid gap-5">
              {bookings.map((booking) => {
                const status = statusDetails[booking.status] || statusDetails.pending;
                const StatusIcon = status.icon;
                return <article key={booking._id} className="rounded-3xl border border-amber-500/20 bg-[#4b3b3b]/80 p-6 shadow-xl backdrop-blur-sm sm:p-7">
                  <div className="flex flex-col justify-between gap-4 border-b border-amber-500/20 pb-5 sm:flex-row sm:items-start">
                    <div><p className="text-sm text-amber-100/55">Booking #{booking._id.slice(-8).toUpperCase()}</p><h2 className="mt-1 text-xl font-bold text-amber-50">{new Date(`${booking.date}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</h2></div>
                    <span className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold ${status.class}`}><StatusIcon /> {status.label}</span>
                  </div>
                  <div className="mt-5 grid gap-4 text-amber-100/80 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex items-center gap-3"><FiClock className="text-xl text-amber-400" /><div><p className="text-xs text-amber-100/55">Time</p><p className="font-semibold">{new Date(`2000-01-01T${booking.time}:00`).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</p></div></div>
                    <div className="flex items-center gap-3"><FiUsers className="text-xl text-amber-400" /><div><p className="text-xs text-amber-100/55">Party size</p><p className="font-semibold">{booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}</p></div></div>
                    <div className="flex items-center gap-3"><FiPhone className="text-xl text-amber-400" /><div><p className="text-xs text-amber-100/55">Contact</p><p className="font-semibold">{booking.phone}</p></div></div>
                    <div className="flex items-center gap-3"><FiMail className="text-xl text-amber-400" /><div><p className="text-xs text-amber-100/55">Email</p><p className="truncate font-semibold">{booking.email}</p></div></div>
                  </div>
                  {(booking.occasion || booking.specialRequest || booking.adminNote) && <div className="mt-5 rounded-xl bg-[#2D1B0E]/55 p-4 text-sm leading-6 text-amber-100/75">{booking.occasion && <p><span className="font-semibold text-amber-300">Occasion:</span> {booking.occasion}</p>}{booking.specialRequest && <p><span className="font-semibold text-amber-300">Your request:</span> {booking.specialRequest}</p>}{booking.adminNote && <p><span className="font-semibold text-amber-300">Note from the restaurant:</span> {booking.adminNote}</p>}</div>}
                  {['pending', 'approved'].includes(booking.status) && <div className="mt-5 flex justify-end"><button onClick={() => cancelBooking(booking._id)} disabled={cancellingId === booking._id} className="inline-flex items-center gap-2 rounded-lg border border-red-400/40 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500/10 disabled:opacity-50"><FiXCircle /> {cancellingId === booking._id ? 'Cancelling…' : 'Cancel booking'}</button></div>}
                  {['cancelled', 'declined'].includes(booking.status) && <div className="mt-5 flex justify-end"><button onClick={() => deleteBooking(booking._id)} disabled={deletingId === booking._id} className="inline-flex items-center gap-2 rounded-lg border border-red-400/40 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500/15 disabled:opacity-50"><FiTrash2 /> {deletingId === booking._id ? 'Deleting…' : 'Delete from history'}</button></div>}
                </article>;
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default MyBookings;
