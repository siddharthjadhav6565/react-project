import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav style={{ padding: 20, borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ marginRight: 20 }}>Home</Link>
      <Link to="/cart" style={{ marginRight: 20 }}>Cart</Link>
    </nav>
  );
}
