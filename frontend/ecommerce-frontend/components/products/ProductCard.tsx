import Image from "next/image";
import type { CatalogProduct } from "../../lib/catalog";
import AddToCartButton from "./AddToCartButton";
import styles from "./product-card.module.css";

type ProductCardProps = {
    product: CatalogProduct;
    name: string;
    description: string;
    imageAlt: string;
    priceLabel: string;
};

export default function ProductCard({
    product,
    name,
    description,
    imageAlt,
    priceLabel,
}: ProductCardProps) {
    return (
        <article className={styles.card}>
            <div className={styles.imageWrap}>
                <Image
                    src={product.image}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 360px"
                />
            </div>
            <div className={styles.body}>
                <h2>{name}</h2>
                <p className={styles.description}>{description}</p>
                <p className={styles.price}>{priceLabel}</p>
                <AddToCartButton product={product} name={name} />
            </div>
        </article>
    );
}
