import { useState } from "react";

// 🔹 Cart logic
export function useCart(){
    const [cart, setCart] = useState([]);
    function addToCart(product) {
        setCart((prev) => {
        const existingItem = prev.find((item) => item.id === product.id);
        return existingItem
            ? prev.map((item) =>
                item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
            : [...prev, { ...product, quantity: 1 }];
        });
    }

    function removeFromCart(productId) {
        setCart((prev) =>
        prev
            .map((item) =>
            item.id === productId
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )
            .filter((item) => item.quantity > 0)
        );
    }

    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    return { cart, addToCart, removeFromCart, totalItems };
}
