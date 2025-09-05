import cartIcon from "../assets/cart-icon.png";
import "../styles/card.css";
import formatRand from "../utils/formater";
import { useAppContext } from "../context/AppContext.jsx";

const ProductCard = ({ product }) => {
  const { addToCart } = useAppContext();
  const { id, title, price, description, category, img, rating } = product;

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="product-card" key={id}>
      <div className="img-container">
        <img src={product.image} />
      </div>
      <div className="product-details">
        <h4>{title}</h4>
        <p>{category}</p>
        <p>
          ⭐ {rating.rate}({rating.count})
        </p>
        <div className="purchase">
          <h4>{formatRand(price)}</h4>
          <button onClick={handleAddToCart}>
            <img src={cartIcon} id="icon" alt="cart icon" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
