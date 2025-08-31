import Header from "../components/header";
import HeroSection from "../components/hero";
import MainSection from "../components/mainSection";
import Footer from "../components/footer";

const HomePage = () => {
  return (
    <div className="home-page">
      <Header />
      <HeroSection />
      <MainSection />
      <Footer />
    </div>
  );
};

export default HomePage;
