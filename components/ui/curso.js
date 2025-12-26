"use client";

import styles from "@/components/ui/curso.module.css";

export default function Curso({ curso }) {
    const { titulo, contenido, imagen } = curso;
    
    const backgroundStyle = {
        backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.7)), url(${imagen.url})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
    };
    
    return (
        <section className={`my-5 ${styles.curso}`} style={backgroundStyle}>
            <div className={`contenedor ${styles.grid}`}>
                <div className={styles.contenido}>
                    <h2 className="heading">{titulo}</h2>
                    <p>{contenido[0]?.children[0]?.text}</p>
                </div>
            </div>
        </section>
    );
}
