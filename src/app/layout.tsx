import "@fontsource/bodoni-moda/500.css";
import "@fontsource/bodoni-moda/600-italic.css";
import "@fontsource-variable/inter";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "./globals.css";

export const metadata = { title: "Short n’ Scheduled | Sabrina Carpenter" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
