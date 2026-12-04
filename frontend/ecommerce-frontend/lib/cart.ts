export type CartItem = {
    id: string;
    name: string;
    price: number;
    quantity: number;
};

export const CART_STORAGE_KEY = "catalogo-ventas:cart";

export function isCartItem(value: unknown): value is CartItem {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const item = value as Record<string, unknown>;
    return typeof item.id === "string"
        && typeof item.name === "string"
        && item.name.trim().length > 0
        && typeof item.price === "number"
        && Number.isFinite(item.price)
        && item.price > 0
        && typeof item.quantity === "number"
        && Number.isInteger(item.quantity)
        && item.quantity > 0;
}

export function readCart(): CartItem[] {
    const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    if (storedCart === null) {
        return [];
    }

    const parsedCart: unknown = JSON.parse(storedCart);
    if (!Array.isArray(parsedCart) || !parsedCart.every(isCartItem)) {
        throw new Error("Stored cart has an invalid format");
    }

    return parsedCart;
}

export function writeCart(items: CartItem[]) {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

export function addProductToCart(product: Omit<CartItem, "quantity">): CartItem[] {
    const items = readCart();
    const existingItem = items.find((item) => item.id === product.id);
    const nextItems = existingItem
        ? items.map((item) => item.id === existingItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item)
        : [...items, { ...product, quantity: 1 }];

    writeCart(nextItems);
    return nextItems;
}
