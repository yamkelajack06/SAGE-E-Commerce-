import { useState, useEffect, useRef } from "react";
import dropDownIcon from "../assets/dropdown.png";
import gridIcon from "../assets/grid.png";
import listIcon from "../assets/list.png";
import filterIcon from "../assets/filter.png";
import "../styles/productsPage.css";
import ProductCard from "../components/productCard";
import MobileFilter from "../components/mobileFilter";

const Products = () => {
  const [numProducts, setNumProducts] = useState(20);
  const [showDropDown, setShowDropdown] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Ref for the sidebar container
  const sidebarRef = useRef(null);

  const handleDropdown = () => {
    setShowDropdown(!showDropDown);
    handleClass();
  };

  const handleClass = () => {
    let className;
    showDropDown === true ? (className = "show") : (className = "hide");
    console.log(className);
    return className;
  };

  // Handle sidebar class the same way as dropdown
  const handleSidebarClass = () => {
    let className;
    isMobileFilterOpen === true ? (className = "show") : (className = "hide");
    return className;
  };

  let classN = handleClass();
  let sidebarClassN = handleSidebarClass();

  // Lock scroll when mobile filter sidebar is open
  useEffect(() => {
    if (isMobileFilterOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileFilterOpen]);

  // Close sidebar on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target) &&
        isMobileFilterOpen
      ) {
        setIsMobileFilterOpen(false);
      }
    };
    window.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileFilterOpen]);

  return (
    <section id="products" className="products">
      <h1 className="product-label">Products</h1>
      <p className="product-label">{numProducts} procucts found</p>

      <div className="filter-and-products-wrapper">
        <button
          id="filter"
          className="filter"
          onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
        >
          <img src={filterIcon} alt="filter icon" /> <p>Filters</p>
        </button>

        {/* Mobile filter sidebar - following dropdown pattern */}
        <div
          ref={sidebarRef}
          className={`mobile-filter-sidebar ${sidebarClassN}`}
        >
          <MobileFilter
            isOpen={isMobileFilterOpen}
            onClose={() => setIsMobileFilterOpen(false)}
          />
        </div>

        <div className="products-section-container">
          <div id="btns-container" className="btns-container">
            <div id="featured-wrapper" className="featured-wrapper">
              <button
                id="featured-items"
                className="featured-items"
                onClick={handleDropdown}
              >
                <p>Featured</p>
                <img src={dropDownIcon} alt="drop down icon" />
              </button>

              <ul id="dropdown" className={`dropdown ${classN}`}>
                <li>Featured</li>
                <li>Price: Low to high</li>
                <li>Price: High to low</li>
                <li>Highest Rated</li>
                <li>Name: A to Z</li>
              </ul>
            </div>

            <ViewButtons />
          </div>

          <div id="products-container" className="products-cotainer list">
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
          </div>
        </div>
      </div>
    </section>
  );
};

const ViewButtons = () => {
  const [isClicked, setIsClicked] = useState({ grid: true, list: false });

  const handleClicked = () => {
    const newClicked = { grid: !isClicked.grid, list: !isClicked.list };
    setIsClicked(newClicked);
  };

  return (
    <div id="view-buttons-container" className="view-buttons-container">
      <button
        id="grid-view"
        className={`grid-view ${isClicked.grid ? "clicked" : "notClicked"}`}
        onClick={handleClicked}
      >
        <img src={gridIcon} alt="grid view icon" />
      </button>
      <button
        id="list-view"
        className={`list-view ${isClicked.list ? "clicked" : "notClicked"}`}
        onClick={handleClicked}
      >
        <img src={listIcon} alt="list view icon" />
      </button>
    </div>
  );
};

export default Products;
