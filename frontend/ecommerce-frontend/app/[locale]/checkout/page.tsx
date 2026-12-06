"use client";

import {
    useEffect,
    useMemo,
    useState,
    useSyncExternalStore,
    type FormEvent,
} from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "../../../i18n/navigation";
import {
    getCartSnapshot,
    getServerCartSnapshot,
    parseCartSnapshot,
    subscribeToCart,
} from "../../../lib/cart";
import { createCheckoutSession } from "../../../lib/payments";
import styles from "./checkout.module.css";

export default function CheckoutPage() {
    const t = useTranslations("Checkout");
    const locale = useLocale();
    const [email, setEmail] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const cartSnapshot = useSyncExternalStore(
        subscribeToCart,
        getCartSnapshot,
        getServerCartSnapshot,
    );
    const cartState = useMemo(() => {
        try {
            return { items: parseCartSnapshot(cartSnapshot), hasError: false };
        } catch {
            return { items: [], hasError: true };
        }
    }, [cartSnapshot]);

    useEffect(() => {
        if (cartState.hasError) {
            console.error("Unable to load the shopping cart");
        }
    }, [cartState.hasError]);

    const items = cartState.items ?? [];
    const isLoading = cartState.items === null;
    const formatPrice = new Intl.NumberFormat(locale, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
    const hasPaymentApi = Boolean(process.env.NEXT_PUBLIC_API_URL);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError(null);
        setIsSubmitting(true);

        try {
            const checkoutUrl = await createCheckoutSession(items, email, locale);
            window.location.assign(checkoutUrl);
        } catch (checkoutError) {
            console.error("Unable to start payment checkout", checkoutError);
            setError(t("checkoutError"));
            setIsSubmitting(false);
        }
    }

    return (
        <main className={styles.checkoutPage}>
            <header className={styles.heading}>
                <p className={styles.eyebrow}>{t("eyebrow")}</p>
                <h1>{t("title")}</h1>
                <p>{t("description")}</p>
            </header>

            {error && <p className={styles.error} role="alert">{error}</p>}
            {cartState.hasError && <p className={styles.error} role="alert">{t("loadError")}</p>}

            {isLoading ? (
                <p className={styles.message}>{t("loading")}</p>
            ) : cartState.hasError ? null : items.length === 0 ? (
                <section className={styles.emptyState}>
                    <p>{t("empty")}</p>
                    <Link href="/products">{t("browseProducts")}</Link>
                </section>
            ) : (
                <form className={styles.checkoutForm} onSubmit={handleSubmit}>
                    <section className={styles.panel} aria-labelledby="contact-title">
                        <h2 id="contact-title">{t("contactTitle")}</h2>
                        <label className={styles.emailLabel} htmlFor="checkout-email">
                            {t("email")}
                        </label>
                        <input
                            id="checkout-email"
                            type="email"
                            autoComplete="email"
                            placeholder={t("emailPlaceholder")}
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </section>

                    <aside className={styles.panel} aria-labelledby="order-title">
                        <h2 id="order-title">{t("orderTitle")}</h2>
                        <ul className={styles.itemList}>
                            {items.map((item) => (
                                <li className={styles.item} key={item.id}>
                                    <span>
                                        {item.name}
                                        <small>{t("quantity", { quantity: item.quantity })}</small>
                                    </span>
                                    <strong>{formatPrice.format(item.price * item.quantity)}</strong>
                                </li>
                            ))}
                        </ul>
                        <div className={styles.subtotal}>
                            <span>{t("subtotal")}</span>
                            <strong>{formatPrice.format(subtotal)}</strong>
                        </div>
                        <p className={styles.secureNote}>{t("secureNote")}</p>
                        {!hasPaymentApi && (
                            <p className={styles.setupNote} role="status">{t("apiUnavailable")}</p>
                        )}
                        <button
                            className={styles.submitButton}
                            type="submit"
                            disabled={!hasPaymentApi || isSubmitting}
                        >
                            {isSubmitting ? t("submitting") : t("submit")}
                        </button>
                    </aside>
                </form>
            )}
        </main>
    );
}
