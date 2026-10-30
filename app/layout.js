import { Geist, Geist_Mono, Noto_Sans_Bengali, } from "next/font/google";
import "./globals.css";
import Footer from "@/(components)/layouts/Footer";
import Header from "@/(components)/layouts/Header";
import FloatingButtons from "@/(components)/common/FloatingButtons";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
// export const metadata = {
//     title: "BaluPathor | Construction Materials",
//   description:
//     "Order sand, stone chips and construction materials with convenient delivery and project quotations.",
// };
export const metadata = {
  title: "TigerSupplier",
  description: "Tiger Supplier provides quality sand, stone and construction materials.",
};
const playfair = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  variable: "--font-playfair",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className={`min-h-full flex flex-col ${playfair.className}`}><Header />
        {children}
        <FloatingButtons/>
        <Footer />
      </body>
    </html>
  );
}
