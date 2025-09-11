import { useState } from "react";

// custom hook untuk manajemen produk

export function useProducts() {
  const [products, setProducts] = useState([
    { id: 1, barcode: "899123456001", name: "Mie Instan Ayam Bawang", price: 3500 },
    { id: 2, barcode: "899123456002", name: "Kopi Sachet", price: 2000 },
  ]);

  function addProduct(newProduct) {
    setProducts((prev) => [
      ...prev,
      { ...newProduct, id: prev.length + 1, price: parseInt(newProduct.price) },
    ]);
  }

  return { products, addProduct };
}
