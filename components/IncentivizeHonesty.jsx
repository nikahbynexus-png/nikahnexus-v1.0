import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";

function GoldenScale() {
  return (
    <mesh rotation={[0.5, 0.8, 0]}>
      <torusGeometry args={[2, 0.15, 32, 100]} />
      <meshStandardMaterial color={"#FFD700"} emissive={"#FFD700"} emissiveIntensity={1.2} />
    </mesh>
  );
}

export default function IncentivizeHonesty() {
  return (
    <section className="relative bg-royal text-center py-28 overflow-hidden">
      <Canvas className="absolute inset-0 z-0">
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} />
        <GoldenScale />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.3} />
      </Canvas>

      <div className="relative z-10 text-gold max-w-3xl mx-auto px-6">
        <motion.h2
          className="text-4xl font-bold mb-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          We Reward Your Honesty
        </motion.h2>

        <motion.p
          className="text-cream text-lg leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          💡 <span className="text-gold font-semibold">“Success fee is 200,000 PKR —</span> 
          but if you inform us before your marriage event, you pay only <span className="text-gold font-semibold">150,000 PKR.”</span>
        </motion.p>
      </div>
    </section>
  );
}
