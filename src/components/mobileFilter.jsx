import "../styles/filter.css";

const MobileFilter = () => {
  return (
    <aside className="mobile-filter">
      <p className="filter-heading">Refine your product search</p>
      <div className="filters">
        <h2>Categories</h2>
        <Category />
        <Category />
        <Category />
        <Category />
        <h2>Price Range</h2>
        <input type="range" id="price-range" />
      </div>
      <button className="filter-clear">Clear All Filters</button>
    </aside>
  );
};

const Category = ({ category = "Electronics" }) => {
  return (
    <div className="category">
      <input type="checkbox" id="category" />
      <label htmlFor="#category">{category}</label>
    </div>
  );
};

export default MobileFilter;
