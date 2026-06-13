import { motion } from 'framer-motion';

const timeline = [
  {
    year: '200+ years',
    title: 'Ancient Siddha Wisdom',
    description: 'The recipe of Sethsuwa Pranajeewa has been transmitted through generations with time-tested herbal mastery.',
  },
  {
    year: '1970s',
    title: 'Compassionate Herbal Practice',
    description: 'Venerable Waga Gnanaloka Thero treated hundreds using ancient medicine and compassionate service.',
  },
  {
    year: '1990s',
    title: 'Modern Research',
    description: 'Dr. Sujeewa Vithanage blended traditional knowledge with modern Ayurveda research and validation.',
  },
  {
    year: '2023',
    title: 'Awarded Excellence',
    description: 'Recognized as Best Inventor of the Year by the Sri Lanka Chamber of Commerce for medicinal excellence.',
  },
];

function AboutPage() {
  return (
    <div className="space-y-20 py-12 md:py-16">
      <section className="mx-auto max-w-7xl rounded-[3rem] border border-pranared/20 bg-white/90 p-6 shadow-premium md:p-10 lg:p-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6 text-center md:text-left">
            <p className="text-sm uppercase tracking-[0.25em] text-pranared">About Pranajeewa</p>
            <h1 className="text-3xl font-elegant uppercase tracking-[0.08em] text-pranared md:text-5xl">
              The tradition behind the healing medicine.
            </h1>
            <p className="mx-auto max-w-3xl leading-8 text-pranatext md:mx-0">
              Sethsuwa Pranajeewa medicine is the most sought-after product at Sethsuwa Hospital, cherished in Sri Lanka and around the world. Our story is rooted in age-old rituals, earned through decades of patient care and international trust.
            </p>
          </div>
          <img
            src="https://www.pranajeewa.lk/assets/images/prana-dd.png"
            alt="Ayurveda legacy"
            className="w-full max-w-full rounded-[2rem] object-cover"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-10">
        <div className="space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-pranared">Heritage & care</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-pranared">Journey through Pranajeewa’s legacy</h2>
        </div>
        <div className="grid gap-6">
          {timeline.map((item) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-[2rem] border border-pranared/10 bg-pranacream p-8 shadow-premium"
            >
              <span className="text-sm uppercase tracking-[0.2em] text-pranared">{item.year}</span>
              <h3 className="mt-4 text-2xl font-semibold text-pranared">{item.title}</h3>
              <p className="mt-3 leading-8 text-pranatext">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-pranared/10 bg-white/90 p-8 shadow-premium">
          <h3 className="text-3xl md:text-4xl font-semibold text-pranared">A story of devotion</h3>
          <p className="mt-5 leading-8 text-pranatext">
            The monk who first saved lives with his traditional herb formula looked forty at eighty, and his disciplined morning devotion was matched by his compassionate treatment of patients.
          </p>
        </div>
        <div className="rounded-[2rem] border border-pranared/10 bg-white/90 p-8 shadow-premium">
          <h3 className="text-3xl md:text-4xl font-semibold text-pranared">Global reach</h3>
          <p className="mt-5 leading-8 text-pranatext">
            Sethsuwa Pranajeewa medicine is used in the United Kingdom, USA, and beyond, with many patients sharing transformative healing experiences.
          </p>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
