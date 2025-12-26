import { Guitarra, Post, Curso } from "@/components/ui";
import { getGuitarras, getBlogs, getCurso } from "@/lib/data";
import styles from "@/components/ui/grid.module.css";

export default async function Home() {
    const guitarras = await getGuitarras();
    const posts = await getBlogs();
    const curso = await getCurso();

    return (
        <>
            <main className="contenedor">
                <h1 className="heading">Nuestra Colección</h1>

                <div className={styles.grid}>
                    {guitarras?.map((guitarra) => (
                        <Guitarra key={guitarra.id} guitarra={guitarra} />
                    ))}
                </div>
            </main>

            <Curso curso={curso} />

            <section className="contenedor my-5">
                <h2 className="heading">Blog</h2>
                <div className={styles.grid}>
                    {posts?.map((post) => (
                        <Post key={post.id} post={post} />
                    ))}
                </div>
            </section>
        </>
    );
}
