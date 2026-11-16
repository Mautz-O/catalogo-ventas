import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import styles from "./hero.module.css";

export default function Hero() {
    const t = useTranslations("HomePage");

    return (
        <section className={styles.hero} aria-labelledby="hero-title">
            <div className={styles.heroContent}>
                <h1 className={styles.heroTitle} id="hero-title">
                    {t("title")}
                </h1>
                <p className={styles.heroDescription}>
                    {t("subtitle")}
                </p>
                <Link href="/products" className={styles.heroButton}>
                    {t("exploreProducts")}
                    <span aria-hidden="true">→</span>
                </Link>
            </div>

            <div className={styles.heroImage}>
                <Image
                    src="/hero-image.png"
                    alt={t("heroImageAlt")}
                    width={1536}
                    height={1024}
                    priority
                    sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 600px"
                />
            </div>
        </section>
    );
}
