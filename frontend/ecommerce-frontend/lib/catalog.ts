export type CatalogProduct = {
    id: string;
    price: number;
    image: string;
};

export const catalogProducts: CatalogProduct[] = [
    {
        id: "wireless-headphones",
        price: 89.9,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "linen-shirt",
        price: 42,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "leather-backpack",
        price: 128,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "ceramic-mug",
        price: 18.5,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "desk-lamp",
        price: 54,
        image: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "running-sneakers",
        price: 96,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    },
];
