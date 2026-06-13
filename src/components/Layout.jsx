import { motion } from 'framer-motion';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pranawhite via-pranacream to-pranaglow text-pranatext">
      <Navbar />
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="mx-auto max-w-screen-2xl px-4 md:px-6 lg:px-8"
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
}

export default Layout;
