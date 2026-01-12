import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Inezu Soriano",
  description: "Porfolio built with Next.js (App Router).",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main className="container">{children}</main>
        <footer className="container" style={{ opacity: 0.75 }}>
          <hr />
          © {new Date().getFullYear()} · Inezu Soriano's Portfolio.
        </footer>
      </body>
    </html>
  );
}