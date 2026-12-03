"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { addProductToCart } from "../../lib/cart";
import type { CatalogProduct } from "../../lib/catalog";
import styles from "./product-card.module.css";

type AddToCartButtonProps = {
    product: CatalogProduct;
    name: string;
};

export default function AddToCartButton({ product, name }: AddToCartButtonProps) {
    const t = useTranslations("Products");
    const [status, setStatus] = useState<"idle" | "added" | "error">("idle");

    function handleAdd() {
        try {
            addProductToCart({
                id: product.id,
                name,
                price: product.price,
            });
            setStatus("added");
            window.setTimeout(() => setStatus("idle"), 1600);
        } catch (storageError) {
            console.error("Unable to add the product to the cart", storageError);
            setStatus("error");
        }
    }

    return (
        <div className={styles.actions}>
            <button
                type="button"
                className={styles.addButton}
                onClick={handleAdd}
            >
                {status === "added" ? t("added") : t("addToCart")}
            </button>
            {status === "error" ? (
                <p className={styles.error} role="alert">{t("addError")}</p>
            ) : null}
        </div>
    );
}
