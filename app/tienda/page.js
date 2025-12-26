import { Guitarra } from "@/components/ui";
import styles from "@/components/ui/grid.module.css";
import { getGuitarras } from "@/lib/data";

export const metadata = {
    title: "Tienda",
    description: "Tienda virtual, venta de guitarras y accesorios",
};

export default async function Tienda() {
    const guitarras = await getGuitarras();

    return (
        <>
            <div className="contenedor">
                <h1 className="heading">Nuestra Colección</h1>

                <div className={styles.grid}>
                    {guitarras?.map((guitarra) => (
                        <Guitarra key={guitarra.id} guitarra={guitarra} />
                    ))}
                </div>
            </div>
        </>
    );
}
