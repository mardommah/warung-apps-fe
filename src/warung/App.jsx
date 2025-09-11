import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import BarcodeScanner from "./components/BarcodeScanner";
import AddProductForm from "./components/AddProductForm";
import { useProducts } from "./hooks/UseProduct";

export default function App() {
  const { products, addProduct } = useProducts();
  const [cart, setCart] = useState([]);
  const [showScanner, setShowScanner] = useState(false);
  const [newBarcode, setNewBarcode] = useState(null);

  // 🔹 Cart logic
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

  // 🔹 Barcode handler
  function handleBarcodeScan(code) {
    const product = products.find((p) => p.barcode === code);
    if (product) {
      addToCart(product);
    } else {
      setNewBarcode(code); // barcode baru → minta input produk
    }
    setShowScanner(false);
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} />

      <div className="p-4">
        <button
          onClick={() => setShowScanner(!showScanner)}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          {showScanner ? "Tutup Scanner" : "Scan Barcode"}
        </button>
      </div>

      {showScanner && <BarcodeScanner onDetected={handleBarcodeScan} />}

      {newBarcode && (
        <AddProductForm
          barcode={newBarcode}
          onSave={(p) => {
            addProduct(p);
            setNewBarcode(null);
          }}
          onCancel={() => setNewBarcode(null)}
        />
      )}

      <ProductList products={products} addToCart={addToCart} />
      <Cart cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} />
    </div>
  );
}
