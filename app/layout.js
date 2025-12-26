import { Outfit } from "next/font/google";
import "normalize.css";
import "./globals.css";
import { Header, Footer } from "@/components/layout";
import { CarritoProvider } from "@/context/CarritoContext";
import { Toaster } from "sonner";

const outfit = Outfit({
    subsets: ["latin"],
    weight: ["400", "700", "900"],
});

export const metadata = {
    title: {
        template: "GuitarLA - %s",
        default: "GuitarLA",
    },
    description: "Blog de música, venta de guitarras, y más",
};

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body className={`${outfit.className}`}>
                <CarritoProvider>
                    <Toaster 
                        position="top-center" 
                        richColors 
                        duration={3000}
                    />
                    <Header />
                    {children}
                    <Footer />
                </CarritoProvider>
            </body>
        </html>
    );
}
