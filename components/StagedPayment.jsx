import { motion } from "framer-motion";

const stages = [
  { title: "Stage 1", desc: "Client shortlists a match", fee: "Small Fee" },
  { title: "Stage 2", desc: "Contact exchange", fee: "Additional Fee" },
  { title: "Stage 3", desc: "Engagement fixed", fee: "Partial Success Fee" },
  { title: "Stage 4", desc: "Nikah / Marriage", fee: "Final Payment" },
];

export default function StagedPayment() {
  return (
    <section className="bg-cream text-grayText py-24 text-center relative overflow-hidden">
      <motion.h2
        className="text-3xl font-bold text-gold mb-12"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Staged Payment System
      </motion.h2>

      <div className="relative flex flex-col items-center space-y-10 max-w-2xl mx-auto">
        {stages.map((stage, i) => (
          <motion.div
            key={i}
            className="relative flex flex-col items-center"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
          >
            <motion.div
              className="w-10 h-10 rounded-full bg-gold shadow-[0_0_20px_#FFD700]"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
            />
            <div className="bg-white border border-gold rounded-xl p-5 mt-4 shadow-md w-72">
              <h3 className="text-royal font-semibold text-xl mb-1">{stage.title}</h3>
              <p className="text-grayText">{stage.desc}</p>
              <p className="text-gold mt-1 font-semibold">{stage.fee}</p>
            </div>
            {i !== stages.length - 1 && (
              <motion.div
                className="w-1 h-16 bg-gradient-to-b from-gold to-transparent"
                initial={{ height: 0 }}
                whileInView={{ height: 64 }}
                transition={{ delay: i * 0.3 }}
              />
            )}
          </motion.div>
        ))}
      </div>

      <motion.p
        className="text-grayText mt-12 text-sm"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        Transparency and flexibility — every step of your journey.
      </motion.p>
    </section>
  );
}
