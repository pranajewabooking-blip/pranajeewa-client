import { useEffect, useState } from 'react';
import axios from 'axios';

function statusStyles(status) {
  const map = {
    Pending: 'bg-yellow-100 text-yellow-800',
    Active: 'bg-green-100 text-green-800',
    Completed: 'bg-pranared/10 text-pranared',
    Cancelled: 'bg-gray-200 text-gray-800',
  };
  return map[status] || 'bg-gray-100 text-gray-800';
}

function MyBookingsPage() {
  const [phone, setPhone] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBookings = async () => {
    if (!phone) return;
    setLoading(true);
    try {
      const res = await axios.get(`/api/bookings/my?phone=${encodeURIComponent(phone)}`);
      setBookings(res.data);
    } catch {
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12 py-12 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl rounded-[3rem] border border-pranared/20 bg-white/90 p-10 shadow-premium">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.25em] text-pranared">My bookings</p>
          <h1 className="text-3xl font-elegant uppercase tracking-[0.08em] text-pranared md:text-5xl">Track Your Ayurveda Sessions</h1>
          <p className="max-w-3xl text-lg leading-8 text-pranatext">Enter your phone number to review your booking status and upcoming Ayurveda treatments.</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-[1.4fr_1fr]">
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter phone number"
            className="rounded-3xl border border-pranared/20 bg-pranacream px-5 py-5 text-sm outline-none focus:border-pranared"
          />
          <button
            onClick={fetchBookings}
            className="rounded-full bg-pranared px-6 py-5 text-base font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-pranasecondary"
          >
            Search
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-6">
        {loading ? (
          <div className="rounded-[2rem] border border-pranared/10 bg-pranacream p-8 text-center text-pranared shadow-premium">Loading bookings…</div>
        ) : bookings.length ? (
          bookings.map((booking) => (
            <div key={booking._id} className="rounded-[2rem] border border-pranared/10 bg-white/90 p-8 shadow-premium">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-pranared">{booking.treatment?.title || 'Ayurveda Treatment'}</p>
                  <h2 className="mt-2 text-2xl font-semibold text-pranared">{booking.customerName}</h2>
                  <p className="mt-1 text-sm text-pranatext">{booking.phone}</p>
                </div>
                <span className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold ${statusStyles(booking.status)}`}>{booking.status}</span>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-pranatext">Booking Date</p>
                  <p className="mt-2 text-lg font-semibold text-pranared">{new Date(booking.bookingDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-pranatext">Booking Time</p>
                  <p className="mt-2 text-lg font-semibold text-pranared">{booking.bookingTime}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-pranatext">Created</p>
                  <p className="mt-2 text-lg font-semibold text-pranared">{new Date(booking.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-[2rem] border border-pranared/10 bg-pranacream p-8 text-center shadow-premium">
            <p className="text-lg font-semibold text-pranared">No bookings found yet.</p>
            <p className="mt-2 text-sm text-pranatext">Search with the phone number that was used to book your Ayurveda treatment.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookingsPage;
