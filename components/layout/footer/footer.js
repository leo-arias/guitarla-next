import Link from "next/link";
import styles from "./footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`${styles.contenido} contenedor`}>
                <nav className={styles.navegacion}>
                    <Link href="/">Inicio</Link>
                    <Link href="/nosotros">Nosotros</Link>
                    <Link href="/tienda">Tienda</Link>
                    <Link href="/blog">Blog</Link>
                </nav>

                <p className={styles.copypyright}>
                    © {new Date().getFullYear()} GuitarLA - Todos los derechos
                    reservados
                </p>
            </div>
        </footer>
    );
}
