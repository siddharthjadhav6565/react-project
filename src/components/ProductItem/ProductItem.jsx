import { useDispatch } from "react-redux";
import { addToCart } from "../../store/cartSlice";
import PropTypes from "prop-types";
import { productShape } from "../../data/productShape";

export default function ProductItem({ product }) {
  const dispatch = useDispatch();

  return (
    <div style={{ border: "1px solid #ccc", padding: 10 }}>
      <img
        src={product.thumbnail}
        width="100%"
        height="150"
        loading="lazy"
        style={{ objectFit: "cover" }}
      />
      <h3>{product.title}</h3>
      <p>${product.price}</p>

      <button
        onClick={() => dispatch(addToCart(product))}
        style={{ padding: "8px 12px", marginTop: 10, cursor: "pointer" }}
      >
        Add to Cart
      </button>
    </div>
  );
}

ProductItem.propTypes = {
  product: productShape.isRequired,
};
