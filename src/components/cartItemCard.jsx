import formatRand from "../utils/formater";
import deleteIcon from "../assets/bin.png";
import "../styles/cartItem.css";
import { useAppContext } from "../context/AppContext.jsx";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dCUyMHNoaXJ0fGVufDB8fDB8fHww";
const DEFAULT_DESCRIPTION =
  "Black, medium, unisex T-shirt – classic fit, soft cotton.";
const DEFAULT_CATEGORY = "Men's clothing";
const DEFAULT_PRICE = formatRand(520.3);

const CartItem = ({
  product,
  description = DEFAULT_DESCRIPTION,
  category = DEFAULT_CATEGORY,
  price = DEFAULT_PRICE,
  img = DEFAULT_IMAGE,
}) => {
  const { updateCartItemQuantity, removeFromCart, globalState } =
    useAppContext();

  const cartItem = globalState.cartItems.find(
    (item) => item.id === product?.id
  );
  const quantity = cartItem ? cartItem.quantity : 1;

  const handleAdd = () => {
    updateCartItemQuantity(product.id, quantity + 1);
  };

  const handleRemove = () => {
    updateCartItemQuantity(product.id, quantity - 1);
  };

  const handleDelete = () => {
    removeFromCart(product.id);
  };

  return (
    <div className="cart-item">
      <div className="item-details-container">
        <img src={img} alt="item image" />
        <div className="item-details">
          <h3>{description}</h3>
          <p>{category}</p>
          <div className="btn-container">
            <button
              aria-label="decrement button"
              id="remove-button"
              onClick={handleRemove}
            >
              -
            </button>
            <p>{quantity}</p>
            <button
              id="add-button"
              aria-label="increment button"
              onClick={handleAdd}
            >
              +
            </button>
          </div>
        </div>
      </div>
      <div className="item-control">
        <button onClick={handleDelete}>
          <img src={deleteIcon} alt="dustbin icon" />
        </button>
        <p>{price}</p>
      </div>
    </div>
  );
};

export default CartItem;
