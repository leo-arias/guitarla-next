import Image from "next/image";
import Link from "next/link";
import styles from "@/components/ui/guitarras.module.css";

export default function Guitarra({ guitarra }) {
    const { nombre, descripcion, imagen, precio, url } = guitarra;

    return (
        <div className={styles.guitarra}>
            <Image
                src={imagen.formats.medium.url}
                alt={`Imagen guitarra ${nombre}`}
                width={600}
                height={400}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            <div className={styles.contenido}>
                <h3>{nombre}</h3>
                <p className={styles.descripcion}>{descripcion[0]?.children[0]?.text}</p>
                <p className={styles.precio}>${precio}</p>
                <Link href={`/guitarras/${url}`} className={styles.enlace}>
                    Ver Producto
                </Link>
            </div>
        </div>
    );
}
