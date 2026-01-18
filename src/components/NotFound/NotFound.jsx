import { useRouteError } from "react-router-dom";

export default function NotFound() {
  const error = useRouteError();

  return (
    <div style={{ padding: 20 }}>
      <h1>404 - Page Not Found</h1>

      <h3>Error Details:</h3>
      <p><strong>Status:</strong> {error?.status || "Unknown"}</p>
      <p><strong>Status Text:</strong> {error?.statusText || "No status text"}</p>
      <p><strong>Message:</strong> {error?.message || "Unknown error occurred"}</p>

      <pre style={{
        background: "#f4f4f4",
        padding: 10,
        marginTop: 20,
        borderRadius: 4
      }}>
        {JSON.stringify(error, null, 2)}
      </pre>
    </div>
  );
}
