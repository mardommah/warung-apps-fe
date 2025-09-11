export function handleBarcodeScan(code, products, addToCart, setNewBarcode, setShowScanner) {
  const product = products.find((p) => p.barcode === code);

  if (product) {
    addToCart(product);
  } else {
    setNewBarcode(code); // barcode baru → minta input produk
  }

  setShowScanner(false); // tutup scanner setelah scan
}
