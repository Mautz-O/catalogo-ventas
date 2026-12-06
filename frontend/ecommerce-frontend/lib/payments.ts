import type { CartItem } from "./cart";

type CheckoutSessionResponse = {
    checkoutUrl: string;
};

function isCheckoutSessionResponse(value: unknown): value is CheckoutSessionResponse {
    if (typeof value !== "object" || value === null || !("checkoutUrl" in value)) {
        return false;
    }

    return typeof value.checkoutUrl === "string";
}

export async function createCheckoutSession(
    items: CartItem[],
    customerEmail: string,
    locale: string,
): Promise<string> {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
    if (!apiUrl) {
        throw new Error("NEXT_PUBLIC_API_URL is not configured");
    }

    const response = await fetch(`${apiUrl}/payments/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            items: items.map(({ id, quantity }) => ({ productId: id, quantity })),
            customerEmail,
            locale,
        }),
    });

    if (!response.ok) {
        throw new Error(`Payment API returned ${response.status}`);
    }

    const result: unknown = await response.json();
    if (!isCheckoutSessionResponse(result)) {
        throw new Error("Payment API returned an invalid checkout session");
    }

    const checkoutUrl = new URL(result.checkoutUrl);
    if (checkoutUrl.protocol !== "https:") {
        throw new Error("Payment API returned an unsupported checkout URL");
    }

    return checkoutUrl.toString();
}
