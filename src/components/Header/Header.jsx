import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "../../store/cartSlice";

export default function Header() {
  const cartCount = useSelector(selectCartCount);

  return (
    <nav style={{ padding: 20, borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ marginRight: 20 }}>Home</Link>

      <Link to="/cart" style={{ marginRight: 20 }}>
        Cart ({cartCount})
      </Link>
    </nav>
  );
}
