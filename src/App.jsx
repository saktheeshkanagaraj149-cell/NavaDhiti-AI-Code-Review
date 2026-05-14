import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsStrip from './components/StatsStrip';
import ProblemSection from './components/ProblemSection';
import SolutionTabs from './components/SolutionTabs';
import HowItWorks from './components/HowItWorks';
import FeaturesSection from './components/FeaturesSection';
import CodeReviewTool from './components/CodeReviewTool';
import LanguagesSection from './components/LanguagesSection';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ background: '#0f172a', color: '#f1f5f9', minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <StatsStrip />
      <ProblemSection />
      <SolutionTabs />
      <HowItWorks />
      <FeaturesSection />
      <CodeReviewTool />
      <LanguagesSection />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
}
