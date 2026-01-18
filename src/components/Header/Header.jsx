import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { selectCartCount } from "../../store/cartSlice";
import { setSearchQuery, selectSearchQuery } from "../../store/searchSlice";

export default function Header() {
  const cartCount = useSelector(selectCartCount);
  const search = useSelector(selectSearchQuery);
  const dispatch = useDispatch();

  return (
    <nav style={{ padding: 20, borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ marginRight: 20 }}>Home</Link>

      <Link to="/cart" style={{ marginRight: 20 }}>
        Cart ({cartCount})
      </Link>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        style={{ padding: "6px 10px", width: 200 }}
      />
    </nav>
  );
}
