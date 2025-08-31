import cartIcon from "../assets/cart-icon.png";
import "../styles/card.css";

//Default values for testing
const DEFAULT_IMAGE =
  "https://www.bing.com/images/search?view=detailV2&ccid=Qx63yI6I&id=D64CD1115BEF702CF7D95B99F8747AF60C049EE0&thid=OIP.Qx63yI6IleXwHEzzUEx3MwHaHa&mediaurl=https%3A%2F%2Fwww.filmyvastra.com%2Fwp-content%2Fuploads%2F2019%2F06%2FBlack-Wide-tshirt-without-hanger-Recovered-scaled.jpg&cdnurl=https%3A%2F%2Fth.bing.com%2Fth%2Fid%2FR.431eb7c88e8895e5f01c4cf3504c7733%3Frik%3D4J4EDPZ6dPiZWw%26pid%3DImgRaw%26r%3D0&exph=2560&expw=2560&q=t-shirt+image&form=IRPRST&ck=04A2E78AB10681AAF3AF24D69637D63A&selectedindex=0&itb=0&ajaxhist=0&ajaxserp=0&vt=2&sim=11&cit=ccid_Qx63yI6I*cp_FF82D639AA7E57DE87DC16922C6941E3*mid_FCF66637DE6D3D3F3C4F5B99F8747AF60C049EE0*thid_OIP.Qx63yI6IleXwHEzzUEx3MwHaHa";
const DEFAULT_DESCRIPTION =
  "Black, medium, unisex T-shirt – classic fit, soft cotton.";
const DEFAULT_CATEGORY = "Men's clothing";
const DEFAULT_RATING = 4.2;
const DEFAULT_PRICE = 270.0;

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
        <h6>{description}</h6>
        <p>{category}</p>
        <p>⭐ {rating}</p>
        <div className="purchase">
          <h4>R{price}</h4>
          <button>
            <img src={cartIcon} alt="cart icon" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
