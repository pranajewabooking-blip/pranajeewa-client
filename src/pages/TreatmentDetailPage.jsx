import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';

function TreatmentDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [treatment, setTreatment] = useState(null);
  const [form, setForm] = useState({ customerName: '', phone: '', bookingDate: '', bookingTime: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get(`/api/treatments/${id}`).then((res) => setTreatment(res.data)).catch(() => setTreatment(null));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/bookings', { ...form, treatmentId: id });
      setMessage('Booking request submitted successfully. We will contact you soon.');
      setForm({ customerName: '', phone: '', bookingDate: '', bookingTime: '' });
    } catch (error) {
      setMessage('Booking submission failed. Please try again.');
    }
  };

  if (!treatment) {
    return <div className="py-24 text-center text-xl text-pranared">Loading treatment details…</div>;
  }

  return (
    <div className="space-y-12 py-12 md:py-16">
      <div className="mx-auto max-w-7xl rounded-[3rem] border border-pranared/20 bg-white/90 p-6 shadow-premium md:p-10">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="rounded-[2rem] bg-pranaglow overflow-hidden">
            <div className="aspect-[4/3]">
              <img src={treatment.image} alt={treatment.title} className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="space-y-6 text-center md:text-left">
            <span className="text-sm uppercase tracking-[0.25em] text-pranared">{treatment.category}</span>
            <h1 className="text-3xl font-elegant uppercase tracking-[0.08em] text-pranared md:text-5xl">{treatment.title}</h1>
            <p className="leading-8 text-pranatext">{treatment.fullDescription}</p>
            <div className="space-y-3 rounded-[1.75rem] bg-pranacream p-6 shadow-inner">
              <h2 className="text-2xl font-semibold text-pranared">Key Features</h2>
              <ul className="space-y-2 text-pranatext">
                {treatment.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-1 inline-block h-2 w-2 rounded-full bg-pranared" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.4fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="rounded-[3rem] border border-pranared/20 bg-pranacream p-6 shadow-premium md:p-10"
        >
          <h2 className="text-3xl font-semibold text-pranared">Book this treatment</h2>
          <p className="mt-3 text-pranatext">Reserve a personalized Ayurveda session with our specialists and enjoy premium healing.</p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <label className="block space-y-2 text-sm text-pranatext">
              <span>Name</span>
              <input
                name="customerName"
                value={form.customerName}
                onChange={handleChange}
                className="w-full rounded-3xl border border-pranared/20 bg-white px-5 py-5 text-sm outline-none focus:border-pranared"
                required
              />
            </label>
            <label className="block space-y-2 text-sm text-pranatext">
              <span>Phone</span>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-3xl border border-pranared/20 bg-white px-5 py-5 text-sm outline-none focus:border-pranared"
                required
              />
            </label>
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block space-y-2 text-sm text-pranatext">
                <span>Date</span>
                <input
                  type="date"
                  name="bookingDate"
                  value={form.bookingDate}
                  onChange={handleChange}
                  className="w-full rounded-3xl border border-pranared/20 bg-white px-5 py-5 text-sm outline-none focus:border-pranared"
                  required
                />
              </label>
              <label className="block space-y-2 text-sm text-pranatext">
                <span>Time</span>
                <input
                  type="time"
                  name="bookingTime"
                  value={form.bookingTime}
                  onChange={handleChange}
                  className="w-full rounded-3xl border border-pranared/20 bg-white px-5 py-5 text-sm outline-none focus:border-pranared"
                  required
                />
              </label>
            </div>
            <button className="w-full rounded-full bg-pranared px-6 py-5 text-base font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-pranasecondary">
              Submit Booking
            </button>
            {message && <p className="text-sm font-medium text-pranared">{message}</p>}
          </form>
          <button
            type="button"
            onClick={() => navigate('/treatments')}
            className="mt-6 block text-center text-sm text-pranatext underline"
          >
            Back to treatments
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export default TreatmentDetailPage;
