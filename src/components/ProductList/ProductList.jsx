import useProducts from "../../hooks/useProducts";
import ProductItem from "../ProductItem/ProductItem";
import { Link } from "react-router-dom";

export default function ProductList() {
  const { products, loading, error } = useProducts();

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
      {products.map((product) => (
        <Link key={product.id} to={`/product/${product.id}`}>
          <ProductItem product={product} />
        </Link>
      ))}
    </div>
  );
}
