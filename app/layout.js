import "./globals.css";
import Link from "next/link";
import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";

export const metadata = {
  title: "The Nafees Clothing",
  description: "Elegant curated clothing by The Nafees Clothing",
  icons: {
    icon: "/favicon30.png",
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="app-body">
        <AuthProvider>
          <CartProvider>
            <div className="app-shell">
              <header className="site-header">
                <div className="site-header-inner">
                  <div className="brand">
                    <div className="brand-logo">TN</div>
                    <div>
                      <div className="brand-text-main">
                        The Nafees Clothing
                      </div>
                      <div className="brand-text-sub">
                        personal boutique by your mom ✨
                      </div>
                    </div>
                  </div>

                  <nav className="nav-links">
                    <Link href="/mom" className="nav-link">
                      Home
                    </Link>
                    <Link href="/mom/products" className="nav-link">
                      Shop
                    </Link>
                    <Link href="/mom/cart" className="nav-link">
                      Cart
                    </Link>
                    <Link
                      href="/admin/login"
                      className="nav-link nav-link--primary"
                    >
                      Admin
                    </Link>
                  </nav>
                </div>
              </header>

              <main className="site-main">{children}</main>

              <footer className="site-footer">
                <div className="site-footer-inner">
                  <span>© {new Date().getFullYear()} The Nafees Clothing.</span>
                  <span>Built with love for Mom&apos;s circle 🩵</span>
                </div>
              </footer>
            </div>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
