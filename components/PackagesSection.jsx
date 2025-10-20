import { motion } from "framer-motion";

const packages = [
  {
    title: "Silver Pack",
    price: "Rs 13,000",
    features: [
      "3 verified matches, background checks",
      "Discounts on all paid services",
      "Success Fee: Rs 50,000"
    ]
  },
  {
    title: "Gold Pack",
    price: "Rs 20,000",
    features: [
      "5 verified matches (Engineers, Doctors, Businessmen)",
      "Discounts on all paid services",
      "Success Fee: Rs 120,000"
    ]
  },
  {
    title: "Platinum Pack",
    price: "Rs 35,000",
    features: [
      "9 matches including overseas connections",
      "Premium Discounts",
      "Success Fee: Rs 300,000"
    ]
  }
];

export default function PackagesSection() {
  return (
    <section id="packages" className="bg-cream text-grayText py-20 text-center">
      <motion.h2 
        className="text-3xl font-bold text-gold mb-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Choose Your Matchmaking Plan
      </motion.h2>

      <div className="flex flex-wrap justify-center gap-8 px-4">
        {packages.map((pack, i) => (
          <motion.div 
            key={i}
            className="bg-white rounded-2xl p-8 w-80 border-2 border-gold shadow-xl"
            whileHover={{ scale: 1.05, y: -10 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <h3 className="text-royal text-2xl font-semibold mb-2">{pack.title}</h3>
            <p className="text-gold font-bold mb-4">{pack.price}</p>
            <ul className="text-grayText text-left list-disc list-inside space-y-2">
              {pack.features.map((f, idx) => <li key={idx}>{f}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
