export default function ProductItem({ product }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 10 }}>
      <img src={product.thumbnail} width="100%" height="150" />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
    </div>
  );
}
