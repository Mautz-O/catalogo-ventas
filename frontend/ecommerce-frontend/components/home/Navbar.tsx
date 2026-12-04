"use client";

import styles from "./Navbar.module.css";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "../../i18n/navigation";
import { useEffect, useState } from "react";


export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const locale = useLocale();
    const t = useTranslations("Navbar");
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const savedTheme = window.localStorage.getItem("theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const theme = savedTheme === "light" || savedTheme === "dark"
            ? savedTheme
            : prefersDark
                ? "dark"
                : "light";

        document.documentElement.dataset.theme = theme;
        const frameId = window.requestAnimationFrame(() => {
            setIsDark(theme === "dark");
        });

        return () => window.cancelAnimationFrame(frameId);
    }, []);

    function toggleTheme() {
        const theme = isDark ? "light" : "dark";
        document.documentElement.dataset.theme = theme;
        window.localStorage.setItem("theme", theme);
        setIsDark(theme === "dark");
    }

    return (
        <nav className={styles.navbar} aria-label={t("navigation")}>
            <div className={styles.logo}>
                <Link href="/">E-commerce
                </Link>
            </div>

            <ul className={styles.navLinks}>
                <li>
                    <Link href="/" className={pathname === "/" ? styles.active : ""}>
                        {t("home")}
                    </Link>
                </li>
                <li>
                    <Link href="/products" className={pathname === "/products" ? styles.active : ""}>
                        {t("products")}
                    </Link>
                </li>
                <li>
                    <Link href="/#about">
                        {t("about")}
                    </Link>
                </li>
            </ul>

            <div className={styles.actions}>
                <Link
                    href="/cart"
                    className={`${styles.cartLink} ${pathname === "/cart" ? styles.active : ""}`}
                    aria-label={t("shoppingCart")}
                    title={t("cartTitle")}
                >
                    <svg
                        className={styles.cartIcon}
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <path d="M3 3h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6" />
                        <circle cx="10" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                    </svg>
                </Link>
                <button
                    type="button"
                    className={styles.themeToggle}
                    onClick={toggleTheme}
                    aria-label={isDark ? t("enableLightMode") : t("enableDarkMode")}
                    aria-pressed={isDark}
                    title={isDark ? t("enableLightMode") : t("enableDarkMode")}
                >
                    {isDark ? (
                        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
                        </svg>
                    )}
                </button>
                <label className={styles.languagePicker}>
                    <span className={styles.languageLabel}>{t("language")}</span>
                    <select
                        className={styles.languageSelect}
                        value={locale}
                        aria-label={t("selectLanguage")}
                        onChange={(event) => {
                            const nextLocale = event.currentTarget.value;
                            if (nextLocale === "es" || nextLocale === "en") {
                                router.replace(pathname, { locale: nextLocale });
                            }
                        }}
                    >
                        <option value="es">Español</option>
                        <option value="en">English</option>
                    </select>
                </label>
                <Link href="/login" className={styles.login}>
                    {t("signIn")}
                </Link>
            </div>
        </nav>
    );
}

