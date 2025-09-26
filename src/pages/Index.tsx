import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import DoctorsSection from '@/components/DoctorsSection';
import HealthCampaignsSection from '@/components/HealthCampaignsSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <DoctorsSection />
        <HealthCampaignsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
