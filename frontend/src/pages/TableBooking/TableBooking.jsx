import React, { useMemo, useState } from 'react';
import axios from 'axios';
import { FiCalendar, FiClock, FiUsers, FiPhone, FiMail, FiUser, FiMessageSquare, FiCheckCircle } from 'react-icons/fi';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { API_BASE_URL } from '../../config.js';

const getToday = () => new Date().toLocaleDateString('en-CA');

const TableBooking = () => {
  const [form, setForm] = useState({
    customerName: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    occasion: '',
    specialRequest: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const times = useMemo(() => {
    const slots = [];
    for (let hour = 11; hour <= 22; hour += 1) {
      for (const minute of [0, 30]) {
        if (hour === 22 && minute === 30) continue;
        slots.push(`${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`);
      }
    }
    return slots;
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await axios.post(`${API_BASE_URL}/api/bookings`, form, {
        headers: { Authorization: `Bearer ${localStorage.getItem('authToken')}` },
      });
      setMessage({ type: 'success', text: response.data.message });
      setForm((current) => ({ ...current, date: '', time: '', guests: '2', occasion: '', specialRequest: '' }));
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'We could not send your booking request. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = 'w-full rounded-xl border border-amber-500/30 bg-[#2D1B0E]/80 px-4 py-3 text-amber-50 outline-none transition placeholder:text-amber-100/35 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20';

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-br from-[#1a120b] via-[#2a1e14] to-[#3e2b1d] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <section className="mb-10 grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-300">
                <FiCalendar /> Dine with us
              </span>
              <h1 className="mt-4 text-4xl font-bold text-amber-50 sm:text-5xl">Reserve your table</h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-amber-100/75">
                Pick a time that suits you and send us your reservation request. Our team will review availability and confirm it from your bookings page.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 rounded-3xl border border-amber-500/20 bg-[#4b3b3b]/60 p-5 text-center shadow-xl">
              <div><FiClock className="mx-auto mb-2 text-2xl text-amber-400" /><p className="text-sm text-amber-100/65">Hours</p><p className="font-semibold text-amber-100">11 AM–10 PM</p></div>
              <div><FiUsers className="mx-auto mb-2 text-2xl text-amber-400" /><p className="text-sm text-amber-100/65">Group size</p><p className="font-semibold text-amber-100">Up to 20</p></div>
              <div><FiCheckCircle className="mx-auto mb-2 text-2xl text-amber-400" /><p className="text-sm text-amber-100/65">Confirmation</p><p className="font-semibold text-amber-100">Staff approved</p></div>
            </div>
          </section>

          <section className="rounded-3xl border border-amber-500/20 bg-[#4b3b3b]/80 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
            <div className="mb-7 flex items-center gap-3">
              <div className="rounded-xl bg-amber-500/15 p-3 text-amber-400"><FiCalendar className="text-xl" /></div>
              <div><h2 className="text-2xl font-bold text-amber-50">Booking details</h2><p className="text-sm text-amber-100/60">Fields marked with * are required.</p></div>
            </div>

            {message.text && (
              <div role="status" className={`mb-6 rounded-xl border px-4 py-3 ${message.type === 'success' ? 'border-green-500/30 bg-green-900/20 text-green-200' : 'border-red-500/30 bg-red-900/20 text-red-200'}`}>
                {message.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block text-sm font-medium text-amber-200">Full name *
                  <span className="relative mt-2 block"><FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-400" /><input className={`${inputClass} pl-11`} name="customerName" value={form.customerName} onChange={handleChange} placeholder="Your full name" maxLength="80" required /></span>
                </label>
                <label className="block text-sm font-medium text-amber-200">Phone number *
                  <span className="relative mt-2 block"><FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-400" /><input className={`${inputClass} pl-11`} type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Your contact number" maxLength="25" required /></span>
                </label>
                <label className="block text-sm font-medium text-amber-200">Email *
                  <span className="relative mt-2 block"><FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-400" /><input className={`${inputClass} pl-11`} type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required /></span>
                </label>
                <label className="block text-sm font-medium text-amber-200">Guests *
                  <span className="relative mt-2 block"><FiUsers className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-amber-400" /><select className={`${inputClass} cursor-pointer pl-11`} name="guests" value={form.guests} onChange={handleChange}>{Array.from({ length: 20 }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1} {index === 0 ? 'guest' : 'guests'}</option>)}</select></span>
                </label>
                <label className="block text-sm font-medium text-amber-200">Date *
                  <input className={`${inputClass} mt-2`} type="date" name="date" min={getToday()} value={form.date} onChange={handleChange} required />
                </label>
                <label className="block text-sm font-medium text-amber-200">Preferred time *
                  <span className="relative mt-2 block"><FiClock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-amber-400" /><select className={`${inputClass} cursor-pointer pl-11`} name="time" value={form.time} onChange={handleChange} required><option value="">Select a time</option>{times.map((time) => <option key={time} value={time}>{new Date(`2000-01-01T${time}:00`).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</option>)}</select></span>
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="block text-sm font-medium text-amber-200">Occasion <input className={`${inputClass} mt-2`} name="occasion" value={form.occasion} onChange={handleChange} placeholder="Birthday, business meal, anniversary…" maxLength="60" /></label>
                <label className="block text-sm font-medium text-amber-200">Special requests
                  <span className="relative mt-2 block"><FiMessageSquare className="absolute left-4 top-4 text-amber-400" /><textarea className={`${inputClass} min-h-28 resize-y pl-11`} name="specialRequest" value={form.specialRequest} onChange={handleChange} placeholder="Dietary needs, seating preference, accessibility…" maxLength="500" /></span>
                </label>
              </div>

              <div className="flex flex-col items-start justify-between gap-4 border-t border-amber-500/20 pt-6 sm:flex-row sm:items-center">
                <p className="max-w-xl text-sm leading-6 text-amber-100/55">Submitting a request does not guarantee a table. We’ll confirm or decline it after checking availability.</p>
                <button type="submit" disabled={submitting} className="inline-flex min-w-48 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 px-6 py-3 font-bold text-[#2D1B0E] transition hover:shadow-lg hover:shadow-amber-500/25 disabled:cursor-not-allowed disabled:opacity-60">
                  <FiCalendar /> {submitting ? 'Sending request…' : 'Request a table'}
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default TableBooking;
