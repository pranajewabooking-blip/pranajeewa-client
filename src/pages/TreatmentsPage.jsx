import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';

function TreatmentsPage() {
  const [treatments, setTreatments] = useState([]);

  useEffect(() => {
    axios.get('/api/treatments').then((res) => setTreatments(res.data)).catch(() => setTreatments([]));
  }, []);

  return (
    <div className="space-y-12 py-12 md:py-16">
      <header className="mx-auto max-w-7xl rounded-[3rem] border border-pranared/20 bg-white/90 p-6 shadow-premium md:p-10">
        <div className="space-y-4 text-center md:text-left">
          <p className="text-sm uppercase tracking-[0.3em] text-pranared">Treatments</p>
          <h1 className="text-3xl font-elegant uppercase tracking-[0.08em] text-pranared md:text-5xl">Our Ayurveda Treatments</h1>
          <p className="mx-auto max-w-3xl text-lg leading-8 text-pranatext md:mx-0">Choose the healing path that suits your body and enjoy premium care from certified Ayurveda specialists.</p>
        </div>
      </header>

      <section className="mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {treatments.map((treatment) => (
          <motion.article
            key={treatment._id}
            whileHover={{ y: -8 }}
            className="overflow-hidden rounded-[2rem] border border-pranared/10 bg-pranacream shadow-premium"
          >
            <div className="aspect-[4/3] overflow-hidden bg-white">
              <img src={treatment.image} alt={treatment.title} className="h-full w-full object-contain p-4" />
            </div>
            <div className="p-6 md:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-pranared">{treatment.category}</span>
              <h2 className="mt-4 text-3xl font-semibold text-pranared">{treatment.title}</h2>
              <p className="mt-4 text-sm leading-7 text-pranatext">{treatment.shortDescription}</p>
              <Link
                to={`/treatments/${treatment._id}`}
                className="mt-6 inline-flex h-14 min-h-[56px] w-full items-center justify-center rounded-full border border-pranared bg-white px-6 text-sm font-semibold uppercase tracking-[0.2em] text-pranared transition hover:bg-pranared/10 md:w-auto"
              >
                View Details →
              </Link>
            </div>
          </motion.article>
        ))}
      </section>
    </div>
  );
}

export default TreatmentsPage;
