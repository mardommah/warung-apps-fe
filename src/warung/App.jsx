import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import BarcodeScanner from "./components/BarcodeScanner";
import AddProductForm from "./components/AddProductForm";
import { useProducts } from "./hooks/UseProduct";
import { useCart } from "./hooks/UseCart";
import { handleBarcodeScan } from "./utils/barcode";

export default function App() {
  const { products, addProduct } = useProducts();
  const { cart, addToCart, removeFromCart, totalItems } = useCart();
  const [showScanner, setShowScanner] = useState(false);
  const [newBarcode, setNewBarcode] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar cartCount={totalItems} />

      {/* Tombol scanner */}
      <div className="p-4">
        <button
          onClick={() => setShowScanner((prev) => !prev)}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          {showScanner ? "Tutup Scanner" : "Scan Barcode"}
        </button>
      </div>

      {/* Scanner */}
      {showScanner && (
        <BarcodeScanner
          width={400}
          height={400}
          onDetected={(code) =>
            handleBarcodeScan(code, products, addToCart, setNewBarcode, setShowScanner)
          }
        />
      )}


      {/* Form tambah produk baru */}
      {newBarcode && (
        <AddProductForm
          barcode={newBarcode}
          onSave={(product) => {
            addProduct(product);
            addToCart(product); // langsung tambah ke cart setelah disimpan
            setNewBarcode(null);
          }}
          onCancel={() => setNewBarcode(null)}
        />
      )}

      {/* Daftar produk & cart */}
      <ProductList products={products} addToCart={addToCart} />
      <Cart cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} />
    </div>
  );
}
