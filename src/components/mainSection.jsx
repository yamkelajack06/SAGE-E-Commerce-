import clothingIcon from "../assets/clothing-icon.png";
import jewelIcon from "../assets/jewelery-icon.png";
import electronicsIcon from "../assets/electronics-icon.png";
import "../styles/main.css";
import ProductCard from "./productCard";
import { Link } from "react-router-dom";

const MainSection = () => {
  //Refactor this code combine -use objects instead and group desciption and category together
  //This is just for quick prototyping
  const mensDesc = "Modern essentials for contemporary men";
  const womenDesc = "Elegant pieces for every occassion";
  const jewlDesc = "Timeless accessories to complete your look";
  const electronicsDesc = "Latest technology for modern living";
  const categories = [
    "Men's clothing",
    "Women's clothing",
    "Jewelery",
    "Electronics",
  ];
  return (
    <main className="main-section">
      <section className="shopping-categories">
        <div className="heading-container">
          <h1>Shop by Category</h1>
          <p>
            Explore our carefully curated collections designed for modern living
          </p>
        </div>
      </section>
      <section className="featured-procucts">
        <CategoryCard
          icon={clothingIcon}
          description={mensDesc}
          category={categories[0]}
        />
        <CategoryCard
          icon={clothingIcon}
          description={womenDesc}
          category={categories[1]}
        />
        <CategoryCard
          icon={jewelIcon}
          description={jewlDesc}
          category={categories[2]}
        />
        <CategoryCard
          icon={electronicsIcon}
          description={electronicsDesc}
          category={categories[3]}
        />
      </section>

      <section className="products">
        <div className="heading-container" id="header-2">
          <div className="heading">
            <h1>Featured Products</h1>
            <p>Discover the most popular items</p>
          </div>
          <button id="view-all">
            <Link to="/products">View all procucts</Link>
          </button>
        </div>
        <div className="product-cards-container">
          {/* <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard /> */}
        </div>
      </section>
    </main>
  );
};

const CategoryCard = ({ category, description, icon }) => {
  return (
    <div className="category-card">
      <div className="icon-container">
        <img src={icon} atl="category icon" />
      </div>
      <h3>{category}</h3>
      <p>{description}</p>
    </div>
  );
};

export default MainSection;
