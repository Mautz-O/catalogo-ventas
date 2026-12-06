export type CartItem = {
    id: string;
    name: string;
    price: number;
    quantity: number;
};

export const CART_STORAGE_KEY = "catalogo-ventas:cart";
const CART_CHANGE_EVENT = `${CART_STORAGE_KEY}:change`;
const SERVER_CART_SNAPSHOT = Symbol("server cart snapshot");
const CART_STORAGE_ERROR = Symbol("cart storage error");

export type CartSnapshot =
    | string
    | null
    | typeof SERVER_CART_SNAPSHOT
    | typeof CART_STORAGE_ERROR;

export function subscribeToCart(onChange: () => void) {
    window.addEventListener("storage", onChange);
    window.addEventListener(CART_CHANGE_EVENT, onChange);

    return () => {
        window.removeEventListener("storage", onChange);
        window.removeEventListener(CART_CHANGE_EVENT, onChange);
    };
}

export function getCartSnapshot(): CartSnapshot {
    try {
        return window.localStorage.getItem(CART_STORAGE_KEY);
    } catch {
        return CART_STORAGE_ERROR;
    }
}

export function getServerCartSnapshot(): CartSnapshot {
    return SERVER_CART_SNAPSHOT;
}

export function parseCartSnapshot(snapshot: CartSnapshot): CartItem[] | null {
    if (snapshot === SERVER_CART_SNAPSHOT) {
        return null;
    }
    if (snapshot === CART_STORAGE_ERROR) {
        throw new Error("Unable to access the shopping cart storage");
    }
    if (snapshot === null) {
        return [];
    }

    const parsedCart: unknown = JSON.parse(snapshot);
    if (!Array.isArray(parsedCart) || !parsedCart.every(isCartItem)) {
        throw new Error("Stored cart has an invalid format");
    }

    return parsedCart;
}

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
    return parseCartSnapshot(getCartSnapshot()) ?? [];
}

export function writeCart(items: CartItem[]) {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(CART_CHANGE_EVENT));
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
