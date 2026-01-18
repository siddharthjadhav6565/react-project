import { useSelector } from "react-redux";
import { selectCartItems, selectCartTotal } from "../../store/cartSlice";
import CartItem from "../CartItem/CartItem";
import { Link } from "react-router-dom";

export default function Cart() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  if (items.length === 0)
    return <p style={{ padding: 20 }}>Your cart is empty.</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Cart</h2>

      {items.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      <h3>Total: ${total}</h3>

      <Link to="/checkout">
        <button style={{ padding: "10px 20px", marginTop: 20 }}>
          Proceed to Checkout
        </button>
      </Link>
    </div>
  );
}
