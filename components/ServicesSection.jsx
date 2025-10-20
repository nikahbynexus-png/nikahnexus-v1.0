import { motion } from "framer-motion";

const services = [
  { title: 'Event Management', desc: 'End-to-end nikah event planning.' },
  { title: 'Photography', desc: 'Capture your special moments.' },
  { title: 'Bookings & Reservations', desc: 'Marquees, hotels, cars, salons.' },
  { title: 'Wardrobe Styling', desc: 'Bridal and groom styling.' },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-royal text-gold py-20 text-center">
      <motion.h2 
        className="text-3xl font-bold mb-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Our Premium Services
      </motion.h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
        {services.map((service, i) => (
          <motion.div 
            key={i}
            className="bg-cream text-grayText rounded-2xl p-6 shadow-xl hover:shadow-2xl border-t-4 border-gold"
            whileHover={{ scale: 1.05, rotateY: 5 }}
            transition={{ type: "spring" }}
          >
            <h3 className="text-xl font-semibold mb-2 text-royal">{service.title}</h3>
            <p>{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
