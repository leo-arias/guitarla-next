"use client";

import { createContext, useContext, useState, useEffect } from "react";

const CarritoContext = createContext();

export function CarritoProvider({ children }) {
    const [carrito, setCarrito] = useState([]);
    const [cargado, setCargado] = useState(false);

    // Cargar carrito desde localStorage al iniciar
    useEffect(() => {
        const carritoLS = localStorage.getItem("carrito");
        if (carritoLS) {
            try {
                setCarrito(JSON.parse(carritoLS));
            } catch (error) {
                console.error("Error al cargar el carrito:", error);
                localStorage.removeItem("carrito");
            }
        }
        setCargado(true);
    }, []);

    // Guardar en localStorage cuando cambie el carrito (solo después de cargar)
    useEffect(() => {
        if (cargado) {
            localStorage.setItem("carrito", JSON.stringify(carrito));
        }
    }, [carrito, cargado]);

    const agregarCarrito = (guitarra) => {
        // Comprobar si la guitarra ya esta en el carrito...
        if (carrito.some((guitarraState) => guitarraState.id === guitarra.id)) {
            // Iterar para actualizar la cantidad (sin mutación)
            const carritoActualizado = carrito.map((guitarraState) => {
                if (guitarraState.id === guitarra.id) {
                    return { ...guitarraState, cantidad: guitarra.cantidad };
                }
                return guitarraState;
            });
            setCarrito(carritoActualizado);
        } else {
            // En caso de que el articulo no exista, es nuevo y se agrega
            setCarrito([...carrito, guitarra]);
        }
    };

    const eliminarProducto = (id) => {
        const carritoActualizado = carrito.filter(
            (producto) => producto.id != id
        );
        setCarrito(carritoActualizado);
    };

    const actualizarCantidad = (guitarra) => {
        const carritoActualizado = carrito.map((guitarraState) => {
            if (guitarraState.id === guitarra.id) {
                return { ...guitarraState, cantidad: parseInt(guitarra.cantidad) };
            }
            return guitarraState;
        });

        setCarrito(carritoActualizado);
    };

    const vaciarCarrito = () => {
        setCarrito([]);
    };

    return (
        <CarritoContext.Provider
            value={{
                carrito,
                agregarCarrito,
                eliminarProducto,
                actualizarCantidad,
                vaciarCarrito,
            }}
        >
            {children}
        </CarritoContext.Provider>
    );
}

export function useCarrito() {
    const context = useContext(CarritoContext);
    if (!context) {
        throw new Error("useCarrito debe usarse dentro de CarritoProvider");
    }
    return context;
}
