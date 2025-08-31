import cartIcon from "../assets/cart-icon.png";
import "../styles/card.css";
import formatRand from "../utils/formater";

//Default values for testing
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dCUyMHNoaXJ0fGVufDB8fDB8fHww";
const DEFAULT_DESCRIPTION =
  "Black, medium, unisex T-shirt – classic fit, soft cotton.";
const DEFAULT_CATEGORY = "Men's clothing";
const DEFAULT_RATING = 4.2;
const DEFAULT_PRICE = formatRand(520.3);

const ProductCard = ({
  img = DEFAULT_IMAGE,
  description = DEFAULT_DESCRIPTION,
  category = DEFAULT_CATEGORY,
  rating = DEFAULT_RATING,
  price = DEFAULT_PRICE,
}) => {
  return (
    <div className="product-card">
      <div className="img-container">
        <img src={img} />
      </div>
      <div className="product-details">
        <h4>{description}</h4>
        <p>{category}</p>
        <p>⭐ {rating}</p>
        <div className="purchase">
          <h4>{price}</h4>
          <button>
            <img src={cartIcon} id = "icon" alt="cart icon" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
