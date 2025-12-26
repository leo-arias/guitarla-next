"use client";

import { useState } from "react";
import { useCarrito } from "@/context/CarritoContext";
import { toast } from "sonner";
import styles from "@/components/ui/guitarras.module.css";

export default function FormularioGuitarra({ guitarra }) {
    const [cantidad, setCantidad] = useState(0);
    const { agregarCarrito } = useCarrito();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (cantidad < 1) {
            toast.error("Debe seleccionar una cantidad");
            return;
        }

        // Construir el objeto de la guitarra seleccionada
        const guitarraSeleccionada = {
            id: guitarra.id,
            imagen: guitarra.imagen.formats.medium.url,
            nombre: guitarra.nombre,
            precio: guitarra.precio,
            cantidad,
        };

        agregarCarrito(guitarraSeleccionada);
        toast.success(`${guitarra.nombre} agregado al carrito`, {
            description: `Cantidad: ${cantidad}`,
        });
        setCantidad(0);
    };

    return (
        <form className={styles.formulario} onSubmit={handleSubmit}>
            <label htmlFor="cantidad">Cantidad:</label>

            <select
                id="cantidad"
                className={styles.select}
                onChange={(e) => setCantidad(parseInt(e.target.value))}
            >
                <option value="0">-- Seleccione --</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
            </select>

            <input type="submit" value="Agregar al Carrito" />
        </form>
    );
}
