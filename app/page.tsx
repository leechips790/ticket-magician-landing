import Hero from './components/Hero';
import Calculator from './components/Calculator';
import SocialProof from './components/SocialProof';
import HowItWorks from './components/HowItWorks';
import LeadForm from './components/LeadForm';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Calculator />
      <SocialProof />
      <HowItWorks />
      <LeadForm />
      <Footer />
    </main>
  );
}
