import Image from "next/image";
import styles from "./page.module.css";
import nosotrosImg from "../../public/img/nosotros.jpg";

export const metadata = {
    title: "Nosotros",
    description: "Sobre nosotros, GuitarLA, tienda de música y accesorios.",
};

export default function Nosotros() {
    return (
        <>
            <main className="contenedor">
                <h1 className="heading">Nosotros</h1>

                <div className={styles.contenido}>
                    <Image alt="Imagen sobre nosotros" src={nosotrosImg} />
                    <div>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit. Sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua. Ut enim ad minim veniam, quis
                            nostrud exercitation ullamco laboris nisi ut aliquip
                            ex ea commodo consequat. Lorem ipsum dolor sit, amet
                            consectetur adipisicing elit. Delectus voluptates
                            officia exercitationem, odit aperiam temporibus non?
                            Quae voluptate voluptatem iste, sit voluptatum ipsa
                            ullam corrupti perferendis laboriosam omnis
                            similique dolor! Lorem ipsum dolor sit amet
                            consectetur adipisicing elit.
                        </p>
                        <p>
                            Duis aute irure dolor in reprehenderit in voluptate
                            velit esse cillum dolore eu fugiat nulla pariatur.
                            Excepteur sint occaecat cupidatat non proident, sunt
                            in culpa qui officia deserunt mollit anim id est
                            laborum. Lorem ipsum dolor sit amet consectetur
                            adipisicing elit.
                        </p>
                    </div>
                </div>
            </main>
        </>
    );
}
