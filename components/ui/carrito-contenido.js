"use client";

import { useMemo } from "react";
import Image from "next/image";
import { useCarrito } from "@/context/CarritoContext";
import { toast } from "sonner";
import styles from "@/components/ui/carrito-contenido.module.css";

export default function CarritoContenido() {
    const { carrito, actualizarCantidad, eliminarProducto, vaciarCarrito } = useCarrito();

    const total = useMemo(() => {
        return carrito.reduce((total, producto) => {
            return total + producto.precio * producto.cantidad;
        }, 0);
    }, [carrito]);

    return (
        <div className={styles.contenido}>
            <div className={styles.carrito}>
                <h2 className={styles.titulo}>Artículos</h2>

                {carrito.length === 0 ? (
                    <p>No hay artículos en el carrito</p>
                ) : (
                    carrito.map((producto) => (
                        <div key={producto.id} className={styles.producto}>
                            <div className={styles.imagen}>
                                <Image
                                    src={producto.imagen}
                                    width={250}
                                    height={480}
                                    alt={`Imagen producto ${producto.nombre}`}
                                />
                            </div>

                            <div>
                                <p className={styles.nombre}>
                                    {producto.nombre}
                                </p>

                                <div className={styles.cantidad}>
                                    <p>Cantidad:</p>
                                    <select
                                        className={styles.select}
                                        value={producto.cantidad}
                                        onChange={(e) => {
                                            actualizarCantidad({
                                                cantidad: e.target.value,
                                                id: producto.id,
                                            });
                                            toast.info('Cantidad actualizada');
                                        }}
                                    >
                                        <option value="1">1</option>
                                        <option value="2">2</option>
                                        <option value="3">3</option>
                                        <option value="4">4</option>
                                        <option value="5">5</option>
                                    </select>
                                </div>
                                <p className={styles.precio}>
                                    $<span>{producto.precio}</span>
                                </p>
                                <p className={styles.subtotal}>
                                    Subtotal: $
                                    <span>
                                        {producto.precio * producto.cantidad}
                                    </span>
                                </p>
                            </div>

                            <button
                                className={styles.eliminar}
                                type="button"
                                onClick={() => {
                                    eliminarProducto(producto.id);
                                    toast.success('Producto eliminado del carrito');
                                }}
                                aria-label={`Eliminar ${producto.nombre} del carrito`}
                            >
                                X
                            </button>
                        </div>
                    ))
                )}
            </div>

            <aside className={styles.resumen}>
                <h2 className={styles.titulo}>Resumen del Pedido</h2>
                <p>Total a pagar: ${total}</p>
                {carrito.length > 0 && (
                    <button 
                        className="btn-vaciar"
                        onClick={() => {
                            toast.promise(
                                Promise.resolve(vaciarCarrito()),
                                {
                                    loading: 'Vaciando carrito...',
                                    success: 'Carrito vaciado correctamente',
                                    error: 'Error al vaciar el carrito',
                                }
                            );
                        }}
                    >
                        Vaciar Carrito
                    </button>
                )}
            </aside>
        </div>
    );
}
