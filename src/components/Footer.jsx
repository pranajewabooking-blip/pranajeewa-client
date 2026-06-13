import { motion } from 'framer-motion';

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="mt-16 bg-pranared px-4 py-12 text-white md:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold uppercase tracking-[0.2em] text-white">Pranajeewa</h3>
          <p className="max-w-md leading-7 text-pranawhite/80">
            Premium Traditional Ayurveda treatment center offering authentic Sri Lankan herbal care with luxury hospitality and healing.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-lg font-semibold uppercase tracking-[0.2em] text-pranagold">Contact</h4>
          <div className="space-y-2 text-sm leading-7 text-pranawhite/80">
            <p>Sethsuwa Pranajeewa</p>
            <p>No 258/19, Vihara Mawatha</p>
            <p>Batalanda Road, Makola South</p>
            <p className="mt-2">info@pranajeewa.lk</p>
            <p>pranajeewa@hotmail.com</p>
            <p>+94 112 964023</p>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-lg font-semibold uppercase tracking-[0.2em] text-pranagold">Follow</h4>
          <div className="flex flex-wrap gap-3 text-sm text-pranawhite/80">
            <a href="https://web.facebook.com/pranajeewaoil/" target="_blank" rel="noreferrer" className="rounded-2xl border border-white/20 px-5 py-3 font-semibold transition hover:border-pranagold hover:text-pranagold">
              Facebook
            </a>
            <a href="https://www.instagram.com/p/DXYjelWE1dh/" target="_blank" rel="noreferrer" className="rounded-2xl border border-white/20 px-5 py-3 font-semibold transition hover:border-pranagold hover:text-pranagold">
              Instagram
            </a>
            <a href="https://www.pranajeewa.lk/" target="_blank" rel="noreferrer" className="rounded-2xl border border-white/20 px-5 py-3 font-semibold transition hover:border-pranagold hover:text-pranagold">
              Official Website
            </a>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-pranared/20 pt-6 text-center text-sm text-pranawhite/70 md:flex md:items-center md:justify-between md:text-left">
        <span>© {new Date().getFullYear()} Pranajeewa Ayurveda. All rights reserved.</span>
        <span className="mt-3 block md:mt-0">Designed for premium healing experiences.</span>
      </div>
    </motion.footer>
  );
}

export default Footer;
