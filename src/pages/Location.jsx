import { motion } from 'framer-motion';

function Location() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-4xl space-y-6 py-12 px-4 sm:px-6"
    >
      <h1 className="text-3xl font-elegant text-pranared md:text-5xl">Our Location</h1>
      <p className="text-lg text-pranatext">
        Sethsuwa Pranajeewa, No 258/19 Vihara Mawatha, Batalanda Road, Makola South.
      </p>
      <div className="rounded-[2rem] overflow-hidden border border-pranared/10">
        <iframe
          title="Pranajeewa Location"
          src="https://www.google.com/maps?q=Pranajeewa&output=embed"
          className="w-full h-64 md:h-96"
        />
      </div>
    </motion.div>
  );
}

export default Location;
