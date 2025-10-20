import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import ServicesSection from '../components/ServicesSection'
import PackagesSection from '../components/PackagesSection'
import IncentivizeHonesty from '../components/IncentivizeHonesty'
import StagedPayment from '../components/StagedPayment'
import CTASection from '../components/CTASection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <HeroSection />
      <main>
        <AboutSection />
        <ServicesSection />
        <PackagesSection />
        <IncentivizeHonesty />
        <StagedPayment />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
