import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);

        if (!res.ok) {
          throw new Error("Failed to fetch product details");
        }

        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) return <p>Loading product...</p>;
  if (error) return <p>Error: {error}</p>;

  if (!product) return <p>No product found.</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>{product.title}</h2>
      <img
        src={product.thumbnail}
        width="300"
        height="300"
        loading="lazy"
        style={{ objectFit: "cover" }}
      />
      <p>{product.description}</p>
      <h3>Price: ${product.price}</h3>
    </div>
  );
}
