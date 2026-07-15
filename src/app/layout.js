import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import { Toaster } from "react-hot-toast";
import { STORE_NAME, STORE_TAGLINE } from "@/lib/constants";

export const metadata = {
  title: `${STORE_NAME} — ${STORE_TAGLINE}`,
  description: STORE_TAGLINE,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-ink text-ivory antialiased">
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <Toaster
              position="bottom-center"
              toastOptions={{
                style: { background: "#151712", color: "#F3EFE6", border: "1px solid rgba(198,161,91,0.3)" },
              }}
            />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-ink-deep mt-20">
      <div className="max-w-6xl mx-auto px-6 py-14 flex flex-col md:flex-row justify-between gap-10">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/emblem.png" alt={STORE_NAME} className="h-10 w-auto opacity-90" />
          <div>
            <p className="font-display text-xl tracking-wide">{STORE_NAME}</p>
            <p className="text-xs text-champagne/60">{STORE_TAGLINE}</p>
          </div>
        </div>
        <div className="text-sm text-champagne/70 flex flex-col gap-2">
          <p>© {new Date().getFullYear()} {STORE_NAME}. All rights reserved.</p>
          <p>Cash on Delivery &amp; Online Payments · Ships across India</p>
        </div>
      </div>
    </footer>
  );
}
