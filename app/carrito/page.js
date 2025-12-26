import { CarritoContenido } from "@/components/ui";

export const metadata = {
    title: "Carrito",
    description: "Carrito de compras, GuitarLA, tienda de música y accesorios.",
};

export default function Carrito() {
    return (
        <main className="contenedor">
            <h1 className="heading">Carrito</h1>

            <CarritoContenido />
        </main>
    );
}
