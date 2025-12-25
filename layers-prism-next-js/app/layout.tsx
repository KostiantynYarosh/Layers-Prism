import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from './components/Cart';
export const metadata: Metadata = {
  title: "Layers Prism",
  description: "Ukrainian fashion brand",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html>
            <body>
                <CartProvider>
                    {children}
                </CartProvider>
            </body>
        </html>
    );
}