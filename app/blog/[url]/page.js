import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "@/components/ui/posts.module.css";
import Image from "next/image";

export async function generateMetadata({ params }) {
    const { url } = await params;
    const post = await getPost(url);

    if (!post) {
        return {
            title: "Post No Encontrado",
        };
    }

    return {
        title: `Post ${post.titulo}`,
        description: `Post ${post.titulo} - ${post.descripcion}`,
    };
}

export default async function Post({ params }) {
    const { url } = await params;

    const post = await getPost(url);

    if (!post) {
        notFound();
    }

    const { titulo, contenido, imagen, publishedAt } = post;
    return (
        <article className={`${styles.post} ${styles["mt-3"]}`}>
            <Image
                src={imagen.url}
                alt={`Imagen post ${titulo}`}
                width={1000}
                height={600}
            />

            <div className={styles.contenido}>
                <h3>{titulo}</h3>
                <p className={styles.fecha}>
                    {new Date(publishedAt).toLocaleDateString()}
                </p>
                
                <div className={styles.texto}>
                    {contenido?.map((parrafo, index) => (
                        <div key={index}>
                            <p>{parrafo?.children[0]?.text}</p>
                            {index < contenido.length - 1 && <br />}
                        </div>
                    ))}
                </div>
                <Link href="/blog" className={styles.enlace}>
                    Volver a Blog
                </Link>
            </div>
        </article>
    );
}

async function getPost(url) {
    const respuesta = await fetch(
        `${process.env.API_URL}/posts?filters[url][$eq]=${url}&populate=imagen`,
        {
            next: { revalidate: 60 }, // Revalida cada 60 segundos
        }
    );
    const { data } = await respuesta.json();
    return data[0];
}
