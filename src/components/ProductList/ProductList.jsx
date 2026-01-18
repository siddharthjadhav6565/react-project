import useProducts from "../../hooks/useProducts";
import ProductItem from "../ProductItem/ProductItem";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectSearchQuery } from "../../store/searchSlice";

export default function ProductList() {
  const { products, loading, error } = useProducts();
  const search = useSelector(selectSearchQuery);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h3>Showing {filtered.length} results</h3>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
        {filtered.map((product) => (
          <Link key={product.id} to={`/product/${product.id}`}>
            <ProductItem product={product} />
          </Link>
        ))}
      </div>
    </div>
  );
}
