"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "../../../i18n/navigation";
import { readCart, writeCart, type CartItem } from "../../../lib/cart";
import styles from "./cart.module.css";

export default function CartPage() {
    const t = useTranslations("Cart");
    const locale = useLocale();
    const [items, setItems] = useState<CartItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        try {
            setItems(readCart());
        } catch (storageError) {
            console.error("Unable to load the shopping cart", storageError);
            setError(t("loadError"));
        } finally {
            setIsLoading(false);
        }
    }, [t]);

    function saveItems(nextItems: CartItem[]) {
        try {
            writeCart(nextItems);
            setItems(nextItems);
            setError(null);
        } catch (storageError) {
            console.error("Unable to save the shopping cart", storageError);
            setError(t("saveError"));
        }
    }

    function changeQuantity(itemId: string, change: number) {
        saveItems(items.map((item) => item.id === itemId
            ? { ...item, quantity: Math.max(1, item.quantity + change) }
            : item));
    }

    function removeItem(itemId: string) {
        saveItems(items.filter((item) => item.id !== itemId));
    }

    const formatPrice = new Intl.NumberFormat(locale, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

    return (
        <main className={styles.cartPage}>
            <header className={styles.heading}>
                <p className={styles.eyebrow}>{t("eyebrow")}</p>
                <h1>{t("title")}</h1>
                <p>{t("description")}</p>
            </header>

            {error && <p className={styles.error} role="alert">{error}</p>}

            <div className={styles.content}>
                <section className={styles.itemsSection} aria-labelledby="cart-items-heading">
                    <h2 id="cart-items-heading">{t("itemsTitle")}</h2>
                    {isLoading ? (
                        <p className={styles.emptyMessage}>{t("loading")}</p>
                    ) : items.length === 0 ? (
                        <div className={styles.emptyState}>
                            <p className={styles.emptyMessage}>{t("empty")}</p>
                            <Link className={styles.continueLink} href="/products">
                                {t("continueShopping")}
                            </Link>
                        </div>
                    ) : (
                        <ul className={styles.itemList}>
                            {items.map((item) => (
                                <li className={styles.item} key={item.id}>
                                    <div className={styles.itemDetails}>
                                        <h3>{item.name}</h3>
                                        <p>{t("unitPrice", { price: formatPrice.format(item.price) })}</p>
                                    </div>
                                    <div className={styles.itemActions}>
                                        <div className={styles.quantityControl} aria-label={t("quantity")}>
                                            <button
                                                type="button"
                                                onClick={() => changeQuantity(item.id, -1)}
                                                disabled={item.quantity <= 1}
                                                aria-label={t("decreaseQuantity", { name: item.name })}
                                            >
                                                −
                                            </button>
                                            <span aria-live="polite">{item.quantity}</span>
                                            <button
                                                type="button"
                                                onClick={() => changeQuantity(item.id, 1)}
                                                aria-label={t("increaseQuantity", { name: item.name })}
                                            >
                                                +
                                            </button>
                                        </div>
                                        <strong>
                                            {formatPrice.format(item.price * item.quantity)}
                                        </strong>
                                        <button
                                            type="button"
                                            className={styles.removeButton}
                                            onClick={() => removeItem(item.id)}
                                            aria-label={t("removeProduct", { name: item.name })}
                                        >
                                            {t("remove")}
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                <aside className={styles.sidebar}>
                    <section className={styles.summary} aria-labelledby="summary-heading">
                        <h2 id="summary-heading">{t("summaryTitle")}</h2>
                        <div className={styles.subtotal}>
                            <span>{t("subtotal")}</span>
                            <strong>{formatPrice.format(subtotal)}</strong>
                        </div>
                        <p className={styles.summaryNote}>{t("summaryNote")}</p>
                    </section>
                </aside>
            </div>
        </main>
    );
}
