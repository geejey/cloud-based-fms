// frontend/pages/_app.tsx
import Link from "next/link";
import "../styles/globals.css";

function MyApp({ Component, pageProps }: any) {
  return (
    <div>
      <nav>
        <Link href="/inventory">Inventory</Link> |{" "}
        <Link href="/sales">Sales</Link>
      </nav>
      <Component {...pageProps} />
    </div>
  );
}

export default MyApp;
