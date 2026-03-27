import PublicNavbar from '../../components/public/PublicNavbar';
import HeroSection from '../../components/public/HeroSection';
import FeaturesSection from '../../components/public/FeaturesSection';
import Footer from '../../components/public/Footer';
import ImpactSection from '../../components/public/ImpactSection';
import RoleSection from '../../components/public/RoleSection';

const Home = () => {
  return (
    <>
      <PublicNavbar />
      <HeroSection />
      <ImpactSection />
      <RoleSection />
      <FeaturesSection />
      <Footer />
    </>
  );
};

export default Home;
