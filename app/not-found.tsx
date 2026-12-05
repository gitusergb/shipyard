
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>404 - Product Not Found</h1>

      <p>Sorry, the product you are looking for does not exist.</p>

      <Link href="/" className="view-button">
      <b> Back to Homepage</b>
       
      </Link>
    </main>
  );
}
