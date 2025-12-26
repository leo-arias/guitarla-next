import { Post } from "@/components/ui";
import styles from "@/components/ui/grid.module.css";
import { getBlogs } from "@/lib/data";

export const metadata = {
    title: "Blog",
    description: "Página sobre blog de GuitarLA",
};

export default async function Blog() {
    const blogs = await getBlogs();

    return (
        <main className="contenedor">
            <h1 className="heading">Blogs</h1>

            <div className={styles.grid}>
                {blogs?.map((post) => (
                    <Post key={post.id} post={post} />
                ))}
            </div>
        </main>
    );
}
