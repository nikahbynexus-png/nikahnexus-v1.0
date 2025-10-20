export default function Footer() {
  return (
    <footer className="bg-royal text-gold text-center py-8 border-t border-gold">
      <div className="space-x-4 mb-2">
        <a href="#about" className="hover:underline">About</a>
        <a href="#services" className="hover:underline">Services</a>
        <a href="#packages" className="hover:underline">Packages</a>
        <a href="#contact" className="hover:underline">Contact</a>
      </div>
      <p className="text-sm text-cream">
        © 2025 Nikah Nexus. All Rights Reserved.
      </p>
    </footer>
  );
}
