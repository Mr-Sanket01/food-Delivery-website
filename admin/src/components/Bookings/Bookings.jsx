import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiCalendar, FiCheck, FiClock, FiMail, FiPhone, FiUser, FiUsers, FiX, FiTrash2 } from 'react-icons/fi';
import AdminNavbar from '../Navbar/Navbar';
import { layoutClasses, tableClasses } from '../../assets/dummyadmin';
import { API_BASE_URL } from '../../config.js';

const bookingStatus = {
  pending: 'border-amber-400/30 bg-amber-500/15 text-amber-300',
  approved: 'border-green-400/30 bg-green-500/15 text-green-300',
  declined: 'border-red-400/30 bg-red-500/15 text-red-300',
  cancelled: 'border-slate-400/30 bg-slate-500/15 text-slate-300',
};

const labelForStatus = {
  pending: 'Pending review',
  approved: 'Approved',
  declined: 'Declined',
  cancelled: 'Cancelled by guest',
};

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState('');
  const [deletingId, setDeletingId] = useState('');
  const [clearingHistory, setClearingHistory] = useState(false);

  const loadBookings = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/api/bookings/getall`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setBookings(response.data);
      setError('');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to load table bookings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadBookings(); }, []);

  const updateStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      const response = await axios.put(`${API_BASE_URL}/api/bookings/getall/${id}`, { status }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setBookings((current) => current.map((booking) => booking._id === id ? response.data.booking : booking));
      setError('');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to update the booking.');
    } finally {
      setUpdatingId('');
    }
  };

  const deleteBooking = async (id) => {
    if (!window.confirm('Delete this booking from history?')) return;
    setDeletingId(id);
    try {
      await axios.delete(`${API_BASE_URL}/api/bookings/getall/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setBookings((current) => current.filter((booking) => booking._id !== id));
      setError('');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to delete the booking.');
    } finally {
      setDeletingId('');
    }
  };

  const handleClearHistory = async () => {
    const inactiveCount = bookings.filter((b) => ['cancelled', 'declined'].includes(b.status)).length;
    if (inactiveCount === 0) return;
    if (!window.confirm(`Delete all ${inactiveCount} cancelled and declined bookings from history?`)) return;
    setClearingHistory(true);
    try {
      await axios.delete(`${API_BASE_URL}/api/bookings/getall/clear-history`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setBookings((current) => current.filter((booking) => !['cancelled', 'declined'].includes(booking.status)));
      setError('');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to clear booking history.');
    } finally {
      setClearingHistory(false);
    }
  };

  return (
    <>
      <AdminNavbar />
      <main className={layoutClasses.page}>
        <div className="mx-auto max-w-7xl">
          <div className={layoutClasses.card}>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">Table Booking Management</h1>
                <p className="mt-2 text-amber-100/60">Review new table requests and confirm availability for guests.</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {bookings.some((booking) => ['cancelled', 'declined'].includes(booking.status)) && (
                  <button
                    onClick={handleClearHistory}
                    disabled={clearingHistory}
                    className="inline-flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/15 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500/25 disabled:opacity-50"
                  >
                    <FiTrash2 /> {clearingHistory ? 'Clearing…' : 'Clear History'}
                  </button>
                )}
                <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-200">
                  <FiCalendar /> {bookings.filter((booking) => booking.status === 'pending').length} awaiting review
                </div>
              </div>
            </div>

            {error && <div role="alert" className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-red-500/30 bg-red-900/20 px-4 py-3 text-red-200"><span>{error}</span><button onClick={loadBookings} className="font-semibold underline">Try again</button></div>}

            {loading ? <div className="py-20 text-center text-lg text-amber-200">Loading table bookings…</div> : bookings.length === 0 ? <div className="py-20 text-center text-xl text-amber-100/60">No table bookings found</div> : (
              <div className={tableClasses.wrapper}>
                <table className={tableClasses.table}>
                  <thead className={tableClasses.headerRow}>
                    <tr>
                      {['Booking', 'Guest', 'Date & Time', 'Party', 'Requests', 'Status', 'Action'].map((heading) => <th key={heading} className={tableClasses.headerCell}>{heading}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => {
                      const status = bookingStatus[booking.status] || bookingStatus.pending;
                      return <tr key={booking._id} className={tableClasses.row}>
                        <td className={`${tableClasses.cellBase} font-mono text-sm text-amber-100`}>#{booking._id.slice(-8).toUpperCase()}<p className="mt-1 font-sans text-xs text-amber-100/45">Requested {new Date(booking.createdAt).toLocaleDateString('en-IN')}</p></td>
                        <td className={tableClasses.cellBase}><div className="min-w-48 space-y-1"><p className="flex items-center gap-2 font-medium text-amber-100"><FiUser className="text-amber-400" />{booking.customerName}</p><p className="flex items-center gap-2 text-sm text-amber-100/65"><FiPhone className="text-amber-400" />{booking.phone}</p><p className="flex items-center gap-2 text-sm text-amber-100/65"><FiMail className="text-amber-400" />{booking.email}</p></div></td>
                        <td className={tableClasses.cellBase}><div className="min-w-44 space-y-1 text-amber-100/85"><p className="flex items-center gap-2"><FiCalendar className="text-amber-400" />{new Date(`${booking.date}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p><p className="flex items-center gap-2"><FiClock className="text-amber-400" />{new Date(`2000-01-01T${booking.time}:00`).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</p></div></td>
                        <td className={tableClasses.cellBase}><span className="inline-flex items-center gap-2 text-amber-200"><FiUsers className="text-amber-400" />{booking.guests}</span></td>
                        <td className={tableClasses.cellBase}><div className="max-w-64 text-sm leading-5 text-amber-100/70">{booking.occasion && <p><span className="text-amber-300">Occasion:</span> {booking.occasion}</p>}{booking.specialRequest && <p className="mt-1"><span className="text-amber-300">Note:</span> {booking.specialRequest}</p>}{!booking.occasion && !booking.specialRequest && <span className="text-amber-100/40">—</span>}</div></td>
                        <td className={tableClasses.cellBase}><span className={`inline-flex whitespace-nowrap rounded-full border px-3 py-1.5 text-sm font-semibold ${status}`}>{labelForStatus[booking.status] || 'Pending review'}</span></td>
                        <td className={tableClasses.cellBase}>
                          {booking.status === 'pending' ? (
                            <div className="flex min-w-38 flex-col gap-2">
                              <button onClick={() => updateStatus(booking._id, 'approved')} disabled={updatingId === booking._id} className="inline-flex items-center justify-center gap-1 rounded-lg bg-green-500/15 px-3 py-2 text-sm font-semibold text-green-300 transition hover:bg-green-500/25 disabled:opacity-50"><FiCheck /> {updatingId === booking._id ? 'Saving…' : 'Approve'}</button>
                              <button onClick={() => updateStatus(booking._id, 'declined')} disabled={updatingId === booking._id} className="inline-flex items-center justify-center gap-1 rounded-lg bg-red-500/15 px-3 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500/25 disabled:opacity-50"><FiX /> Decline</button>
                            </div>
                          ) : (
                            <div className="flex min-w-38 items-center gap-2">
                              <button
                                onClick={() => deleteBooking(booking._id)}
                                disabled={deletingId === booking._id}
                                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/15 px-3 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500/25 disabled:opacity-50"
                                title="Delete booking from history"
                              >
                                <FiTrash2 /> {deletingId === booking._id ? 'Deleting…' : 'Delete'}
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>;
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
};

export default Bookings;
