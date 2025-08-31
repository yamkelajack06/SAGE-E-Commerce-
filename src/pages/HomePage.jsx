import Header from "../components/header";
import HeroSection from "../components/hero";
import MainSection from "../components/main";
import Footer from "../components/footer";
import ProductCard from "../components/productCard";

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
