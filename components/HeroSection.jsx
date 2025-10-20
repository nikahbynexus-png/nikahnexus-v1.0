import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative h-screen bg-royal flex flex-col items-center justify-center text-center overflow-hidden">
      <Canvas className="absolute inset-0 z-0">
        <ambientLight intensity={1.2} />
        <pointLight position={[10, 10, 10]} />
        <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <torusGeometry args={[3, 0.18, 32, 100]} />
          <meshStandardMaterial color={"#FFD700"} emissive={"#FFD700"} emissiveIntensity={0.8} />
        </mesh>
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.2} />
      </Canvas>

      <motion.h1 
        className="text-gold text-5xl font-bold z-10"
        initial={{ opacity: 0, y: -50 }} 
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Nikah Nexus
      </motion.h1>

      <motion.p 
        className="text-cream text-lg mt-4 z-10 max-w-xl"
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        AI-Based Muslim Matchmaking for Modern Times — Where values meet vision.
      </motion.p>

      <motion.div 
        className="flex gap-4 mt-8 z-10"
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <button className="bg-gold text-royal px-6 py-3 rounded-full font-semibold hover:scale-105 transition">Find Your Match</button>
        <button className="border border-gold text-gold px-6 py-3 rounded-full font-semibold hover:bg-gold hover:text-royal transition">Join Now</button>
      </motion.div>
    </section>
  );
}
