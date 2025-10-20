import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="bg-cream py-20 text-center text-grayText">
      <motion.h2 
        className="text-3xl font-bold text-gold mb-6"
        initial={{ opacity: 0, y: 50 }} 
        whileInView={{ opacity: 1, y: 0 }}
      >
        Why Nikah Nexus?
      </motion.h2>
      <motion.p 
        className="max-w-3xl mx-auto text-lg"
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }}
      >
        Nikah Nexus combines traditional matchmaking with AI intelligence to ensure compatibility, transparency, and trust.
      </motion.p>

      <div className="flex flex-wrap justify-center gap-6 mt-10 px-4">
        {['Verified Profiles', 'AI Compatibility', 'Privacy & Professionalism'].map((item, i) => (
          <motion.div 
            key={i}
            className="bg-white shadow-lg p-6 rounded-2xl w-64 border border-gold hover:scale-105 transition"
            whileHover={{ y: -5 }}
          >
            <p className="text-grayText font-medium">{item}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
