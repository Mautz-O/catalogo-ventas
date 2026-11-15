"use client";

import Link from "next/link";
import styles from "./Navbar.module.css";
import { usePathname } from "next/navigation";


export default function Navbar() {
    const pathname = usePathname();
    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>
                <Link href="/">E-commerce
                </Link>
            </div>

            <ul className={styles.navLinks}>
                <li>
                    <Link href="/" className={pathname === "/" ? styles.active : ""}>
                        Inicio
                    </Link>
                </li>
                <li>
                    <Link href="/products" className={pathname === "/products" ? styles.active : ""}>
                        Productos
                    </Link>
                </li>
                <li>
                    <Link href="/about" className={pathname === "/about" ? styles.active : ""}>
                        Acerca de
                    </Link>
                </li>
            </ul>

            <div className={styles.actions}>
                <Link href="/cart" className={pathname === "/cart" ? styles.active : ""}>
                    Carrito
                </Link>
                <Link href="/login" className={styles.login}>
                    Ingresar
                </Link>
            </div>
        </nav>
    );
}

