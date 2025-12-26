import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { FormularioGuitarra } from "@/components/ui";
import styles from "@/components/ui/guitarras.module.css";
import { getGuitarra } from "@/lib/data";

export async function generateMetadata({ params }) {
    const { url } = await params;
    const guitarra = await getGuitarra(url);

    if (!guitarra) {
        return {
            title: "Guitarra No Encontrada",
        };
    }

    return {
        title: `Guitarra ${guitarra.nombre}`,
        description: `Guitarra ${guitarra.nombre} - ${guitarra.precio}`,
    };
}

export default async function Producto({ params }) {
    const { url } = await params;
    const guitarra = await getGuitarra(url);

    if (!guitarra) {
        notFound();
    }

    const { nombre, descripcion, imagen, precio } = guitarra;

    return (
        <div className={`contenedor guitarra ${styles.guitarra}`}>
            <Image
                src={imagen.url}
                alt={`Imagen guitarra ${nombre}`}
                width={600}
                height={400}
            />

            <div className={styles.contenido}>
                <h3>{nombre}</h3>
                <p className={styles.descripcion}>
                    {descripcion[0]?.children[0]?.text}
                </p>
                <p className={styles.precio}>${precio} </p>

                <FormularioGuitarra guitarra={guitarra} />

                <Link href="/tienda" className={styles["enlace-volver"]}>
                    Volver a Tienda
                </Link>
            </div>
        </div>
    );
}
