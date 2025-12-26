import Image from "next/image";
import Link from "next/link";
import styles from "@/components/ui/posts.module.css";

export default function Post({ post }) {
    const { titulo, contenido, imagen, publishedAt, url } = post;
    return (
        <article className={styles.post}>
            <Image
                src={imagen.formats.medium.url}
                alt={`Imagen blog ${titulo}`}
                width={600}
                height={400}
                style={{ width: "100%", height: "auto" }}
            />
            <div className={styles.contenido}>
                <h3>{titulo}</h3>
                <p className={styles.resumen}>
                    {contenido[0].children[0].text}
                </p>
                <p className={styles.fecha}>
                    Publicado el: {new Date(publishedAt).toLocaleDateString()}
                </p>
                <Link className={styles.enlace} href={`/blog/${url}`}>
                    Leer Más
                </Link>
            </div>
        </article>
    );
}
