import { useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../../store/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div
        style={{
            border: "1px solid #ddd",
            padding: 15,
            marginBottom: 15,
            borderRadius: 6,
            background: "white",
            display: "flex",
            justifyContent: "space-between",
        }}
        >
      <div style={{ display: "flex", gap: 20 }}>
        <img
          src={item.thumbnail}
          width="80"
          height="80"
          loading="lazy"
          style={{ objectFit: "cover" }}
        />
        <div>
          <h3>{item.title}</h3>
          <p>${item.price}</p>

          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
          </div>
        </div>
      </div>

      <button
        onClick={() => dispatch(removeFromCart(item.id))}
        style={{ background: "red", color: "white", padding: "5px 10px" }}
      >
        Remove
      </button>
    </div>
  );
}
