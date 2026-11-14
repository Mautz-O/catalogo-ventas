import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>
                <Link href="/">Mi Tienda</Link>
            </div>

            <ul className={styles.navLinks}>
                <li>
                    <Link href="/">Inicio</Link>
                </li>
                <li>
                    <Link href="/products">Productos</Link>
                </li>
                <li>
                    <Link href="/about">Acerca de</Link>
                </li>
            </ul>

            <div className={styles.actions}>
                <Link href="/cart">Carrito</Link>
                <Link href="/login" className={styles.login}>
                    Ingresar
                </Link>
            </div>
        </nav>
    );
}

