import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Link } from 'react-router-dom';

const newsSlide = (banner, index) => (
  <div key={banner._id || index} className="relative overflow-hidden rounded-3xl border border-pranared/20 bg-white/90 p-4 shadow-premium">
    <img src={banner.image} alt={banner.title} className="w-full max-w-full h-auto md:h-56 rounded-3xl object-cover" />
    <div className="absolute bottom-4 left-4 rounded-2xl bg-pranared/80 px-4 py-2 text-sm font-semibold text-white shadow-lg">
      {banner.title || 'Pranajeewa Ayurveda Update'}
    </div>
  </div>
);

const treatmentsSample = [
  {
    title: 'Clinic Care',
    category: 'Clinic',
    description: 'Traditional treatments for chronic conditions and holistic wellness.',
    image: 'https://media.istockphoto.com/id/1402865471/photo/the-old-doctor-of-traditional-chinese-medicine-to-the-patients-pulse.jpg?s=612x612&w=0&k=20&c=5ik_S4Vyqwm4gT1lUxhRXV5wL1tOMgT0njX2F_6_wt4=',
    link: '/treatments',
  },
  {
    title: 'Wellness Therapy',
    category: 'Wellness Treatment',
    description: 'Relaxing oil massages and herbal therapies to restore balance.',
    image: 'https://www.cortiva.edu/wp-content/uploads/sites/2/2024/03/35b469_32504cf9018d4092abe0df7aa8375dcamv2.webp',
    link: '/treatments',
  },
  {
    title: 'Sport Massage',
    category: 'Sport Massage Therapy',
    description: 'Specialized therapy for athletes, muscle recovery, and flexibility.',
    image: 'https://cdn1.npcdn.net/images/1749537239_86d11e1b72d27678a85158d879bc178d.webp?md5id=666108a9094a0ec0f62ca61a2eb74538&new_width=1000&new_height=1000&size=max&type=3&w=1768798959&off_wm=1&from=jpeg',
    link: '/treatments',
  },
  {
    title: 'Beauty Rituals',
    category: 'Beauty Treatment',
    description: 'Herbal facial and rejuvenation rituals for radiant skin.',
    image: 'https://img-cdn.publive.online/fit-in/1280x720/filters:format(webp)/elle-india/media/media_files/2025/02/12/9d2Omm3qjRvSmWXbcPRK.png',
    link: '/treatments',
  },
];

function HomePage() {
  const [banners, setBanners] = useState([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    axios.get('/api/news').then((res) => setBanners(res.data)).catch(() => setBanners([]));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (banners.length ? (prev + 1) % banners.length : 0));
    }, 5000);
    return () => clearInterval(interval);
  }, [banners.length]);

  return (
    <div className="space-y-24 py-12 md:py-16">
      <section className="relative overflow-hidden rounded-[3rem] border border-pranared/20 bg-[radial-gradient(circle_at_top,_rgba(185,28,28,0.18),_transparent_30%),linear-gradient(180deg,_#FFF7ED_0%,_#FFFFFF_100%)] p-6 shadow-premium md:p-10 lg:p-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(249,168,37,0.18),_transparent_20%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="space-y-8 text-center md:text-left"
          >
            <span className="inline-flex rounded-full border border-pranared/20 bg-pranared/10 px-4 py-2 text-sm uppercase tracking-[0.3em] text-pranared">
              Traditional Ayurveda
            </span>
            <h1 className="mx-auto max-w-2xl text-3xl font-elegant uppercase leading-tight tracking-[0.08em] text-pranared md:mx-0 md:text-5xl">
              Pranajeewa
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-8 text-pranatext md:mx-0 md:text-xl">
              Experience luxurious Sri Lankan Ayurveda treatments crafted with deep heritage, premium herbs, and soulful care.
            </p>
            <div className="mx-auto flex flex-col items-center gap-4 md:mx-0 md:flex-row md:justify-start">
              <Link to="/treatments" className="inline-flex h-14 min-h-[56px] w-full items-center justify-center rounded-full bg-pranared px-6 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-lg transition hover:bg-pranasecondary md:w-auto">
                Book Treatment
              </Link>
              <a href="#about" className="inline-flex h-14 min-h-[56px] w-full items-center justify-center rounded-full border border-pranared px-6 text-sm font-semibold uppercase tracking-[0.2em] text-pranared transition hover:bg-pranared/10 md:w-auto">
                Learn More
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1 }}
            className="relative"
          >
            <div className="absolute -right-6 top-10 h-32 w-32 rounded-full bg-pranared/10 blur-3xl" />
            <div className="overflow-hidden rounded-[3rem] border border-pranared/10 bg-pranacream p-4 shadow-premium md:p-6">
              <div className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-pranaglow">
                <img
                  src="https://www.pranajeewa.lk/assets/images/whatsapp-image-2023-12-27-at-16.20.31-fd8f2666.jpg"
                  alt="Pranajeewa Ayurveda"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8">
        <div className="space-y-4">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-[0.2em] text-pranared">Latest Ayurveda News</h2>
            <p className="mt-3 max-w-2xl text-pranatext">Stay updated with the latest premium wellness offerings and announcements from Pranajeewa.</p>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-pranared/20 bg-white/90 p-6 shadow-premium">
              {banners.length ? (
                newsSlide(banners[active], active)
              ) : (
                <div className="rounded-[2rem] bg-pranaglow p-6">
                  <div className="aspect-[16/9] rounded-3xl bg-pranaglow" />
                  <div className="mt-6 space-y-3">
                    <div className="h-5 w-1/2 rounded-full bg-pranared/30" />
                    <div className="h-4 w-3/4 rounded-full bg-pranared/20" />
                  </div>
                </div>
              )}
            </div>
            <div className="rounded-[2rem] bg-pranacream p-6 shadow-premium">
              <h3 className="text-xl font-semibold text-pranared">Visit Us</h3>
              <p className="mt-4 text-pranatext">Sethsuwa Pranajeewa, No 258/19 Vihara Mawatha, Batalanda Road, Makola South.</p>
              <p className="mt-4 text-sm text-pranatext">Call +94 (70) 4744700 for direct consultation and booking.</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-pranaglow p-6 shadow-premium">
              <h3 className="text-xl font-semibold text-pranared">Need help booking?</h3>
              <p className="mt-3 text-pranatext">Call our hotline for personalized Ayurveda assistance and immediate consultation.</p>
              <p className="mt-4 text-3xl font-bold text-pranared">+94 (70) 4744700</p>
            </div>
            <div className="hidden lg:block rounded-[2rem] bg-white/95 p-6 shadow-premium">
              <h3 className="text-xl font-semibold text-pranared">Premium service</h3>
              <p className="mt-3 text-pranatext">Our team is ready to guide you through luxurious Ayurvedic care and ritual treatment planning.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="rounded-[2rem] border border-pranared/10 bg-white/90 p-6 shadow-premium md:p-10"
        >
          <img
            src="https://www.pranajeewa.lk/assets/images/whatsapp-image-2023-12-27-at-16.20.31-fd8f2666.jpg"
            alt="About Pranajeewa"
            className="h-full w-full rounded-[1.75rem] object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="space-y-6"
        >
          <span className="inline-flex rounded-full border border-pranared/20 bg-pranared/10 px-4 py-2 text-sm uppercase tracking-[0.25em] text-pranared">
            About Us
          </span>
          <h2 className="text-4xl font-elegant uppercase tracking-[0.08em] text-pranared md:text-5xl">
            Trusted heritage of healing and rewards.
          </h2>
          <p className="leading-8 text-pranatext">
            We, as the Setsuwa Ayurveda Hospital Company, received the Best Inventor of the Year 2023 award by the Sri Lanka Chamber of Commerce. It is the faith of every client that inspires our care.
          </p>
          <p className="leading-8 text-pranatext">
            Thank you very much you all.
          </p>
          <p className="font-semibold text-pranared">Doctor Sujeeva Prasanna Withanage</p>
          <p className="text-sm uppercase tracking-[0.2em] text-pranatext">Managing Director, Setsuwa Ayurveda Hospital</p>
          <Link to="/about" className="inline-flex rounded-full border border-pranared px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-pranared transition hover:bg-pranared/10">
            Read More
          </Link>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8">
        <div className="space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-pranared">Our Treatments</p>
          <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-[0.05em] text-pranared">Signature Ayurveda Services</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {treatmentsSample.map((treatment) => (
            <motion.article
              key={treatment.title}
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-[2rem] border border-pranared/10 bg-white/90 shadow-premium transition"
            >
              <div className="aspect-[4/3] overflow-hidden bg-pranaglow">
                <img src={treatment.image} alt={treatment.title} className="h-full w-full object-contain p-4" />
              </div>
              <div className="p-6">
                <span className="text-xs uppercase tracking-[0.25em] text-pranared">{treatment.category}</span>
                <h3 className="mt-4 text-2xl font-semibold text-pranared">{treatment.title}</h3>
                <p className="mt-3 text-sm leading-7 text-pranatext">{treatment.description}</p>
                <Link to={treatment.link} className="mt-6 inline-flex h-14 min-h-[56px] w-full items-center justify-center rounded-full border border-pranared bg-white px-6 text-sm font-semibold uppercase tracking-[0.2em] text-pranared transition hover:bg-pranared/10 hover:text-pranasecondary sm:w-auto">
                  Learn More →
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
