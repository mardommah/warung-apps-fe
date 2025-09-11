import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import BarcodeScanner from "./components/BarcodeScanner";
import AddProductForm from "./components/AddProductForm";
import { useProducts } from "./hooks/UseProduct";
import { useCart } from "./hooks/UseCart";

export default function App() {
  const { products, addProduct } = useProducts();
  const { cart, addToCart, removeFromCart, totalItems } = useCart();
  const [showScanner, setShowScanner] = useState(false);
  const [newBarcode, setNewBarcode] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar cartCount={totalItems} />

      <div className="p-4">
        <button
          onClick={() => setShowScanner((prev) => !prev)}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          {showScanner ? "Tutup Scanner" : "Scan Barcode"}
        </button>
      </div>

      {showScanner && (
        <BarcodeScanner
          onDetected={(code) =>
            handleBarcodeScan(code, products, addToCart, setNewBarcode, setShowScanner)
          }
          width={400} // contoh kustomisasi
          height={400}
        />
      )}

      {newBarcode && (
        <AddProductForm
          barcode={newBarcode}
          onSave={(product) => {
            addProduct(product);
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
