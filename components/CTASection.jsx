import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="bg-royal text-center py-24 text-gold">
      <motion.h2
        className="text-4xl font-bold mb-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Begin Your Nikah Journey Today
      </motion.h2>
      <motion.p
        className="text-cream mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Your ideal match is waiting — verified, trusted, and AI-selected.
      </motion.p>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-gold text-royal font-semibold px-8 py-3 rounded-full hover:shadow-[0_0_20px_#FFD700] transition"
      >
        Join Nikah Nexus Now
      </motion.button>
    </section>
  );
}
