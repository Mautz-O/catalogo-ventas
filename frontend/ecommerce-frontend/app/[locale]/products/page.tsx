import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import ProductCard from "../../../components/products/ProductCard";
import { catalogProducts } from "../../../lib/catalog";
import { routing } from "../../../i18n/routing";
import styles from "./products.module.css";

export default async function ProductsPage({ params }: PageProps<"/[locale]/products">) {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }

    const t = await getTranslations({ locale, namespace: "Products" });
    const formatPrice = new Intl.NumberFormat(locale, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    return (
        <main className={styles.productsPage}>
            <header className={styles.heading}>
                <p className={styles.eyebrow}>{t("eyebrow")}</p>
                <h1>{t("title")}</h1>
                <p>{t("description")}</p>
            </header>

            <section className={styles.grid} aria-label={t("title")}>
                {catalogProducts.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        name={t(`items.${product.id}.name`)}
                        description={t(`items.${product.id}.description`)}
                        imageAlt={t(`items.${product.id}.imageAlt`)}
                        priceLabel={formatPrice.format(product.price)}
                    />
                ))}
            </section>
        </main>
    );
}
