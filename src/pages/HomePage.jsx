import Header from "../components/header";
import HeroSection from "../components/hero";
import MainSection from "../components/mainSection";
import Footer from "../components/footer";
import "../styles/homepage.css"

const HomePage = () => {
  return (
    <div className="homepage">
      <Header />
      <HeroSection />
      <MainSection />
      <Footer />
    </div>
  );
};

export default HomePage;
