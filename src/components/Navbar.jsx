import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Treatments', path: '/treatments' },
  { label: 'Location', path: '/location' },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-pranared/20 bg-white/95 backdrop-blur-xl shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6 lg:px-8">
        <motion.div
          className="flex items-center gap-3"
          animate={{ y: [0, -4, 0], opacity: [0, 1, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, repeatType: 'mirror' }}
        >
          <img
            src="https://www.pranajeewa.lk/assets/images/pranajeewa-logo-1.png"
            alt="Pranajeewa logo"
            className="h-12 w-12 rounded-full border border-pranared shadow-premium"
          />
          <div>
            <div className="text-sm uppercase tracking-[0.3em] text-pranared">Pranajeewa</div>
            <div className="text-lg font-elegant text-pranared drop-shadow-sm">Luxury Ayurveda</div>
          </div>
        </motion.div>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                `text-sm font-medium uppercase transition ${
                  isActive ? 'text-pranared' : 'text-pranatext hover:text-pranared'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-pranared bg-pranared text-white shadow-lg md:hidden focus:outline-none focus:ring-2 focus:ring-pranared/60"
          aria-controls="mobile-menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <span className="text-2xl font-semibold leading-none">{open ? '×' : '☰'}</span>
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute inset-x-0 top-full border-t border-pranared/10 bg-white/95 shadow-2xl md:hidden"
          id="mobile-menu"
        >
          <div className="flex flex-col gap-3 px-4 py-5">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setOpen(false)}
                className="rounded-2xl bg-white px-4 py-4 text-base font-semibold uppercase text-pranatext transition hover:bg-pranared/10 hover:text-pranared"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
}

export default Navbar;
