"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./header.module.css";
import { usePathname } from "next/navigation";
import logo from "@/public/img/logo.svg";

export default function Header() {
    const pathname = usePathname();

    return (
        <header className={styles.header}>
            <div className={`${styles.barra} contenedor`}>
                <Link href="/">
                    <Image
                        src={logo}
                        alt="Logo GuitarLA"
                        className={styles.imagen}
                    />
                </Link>

                <nav className={styles.navegacion}>
                    <Link
                        href="/"
                        className={pathname === "/" ? styles.active : ""}
                    >
                        Inicio
                    </Link>
                    <Link
                        href="/nosotros"
                        className={
                            pathname === "/nosotros" ? styles.active : ""
                        }
                    >
                        Nosotros
                    </Link>
                    <Link
                        href="/tienda"
                        className={pathname === "/tienda" ? styles.active : ""}
                    >
                        Tienda
                    </Link>
                    <Link
                        href="/blog"
                        className={pathname === "/blog" ? styles.active : ""}
                    >
                        Blog
                    </Link>

                    <Link 
                        href="/carrito"
                        aria-label="Ver carrito de compras"
                    >
                        <Image
                            src="/img/carrito.png"
                            alt="Carrito"
                            width={30}
                            height={25}
                        />
                    </Link>
                </nav>
            </div>
        </header>
    );
}
