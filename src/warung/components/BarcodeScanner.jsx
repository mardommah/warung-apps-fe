import { useState } from "react";
import BarcodeScannerComponent from "react-qr-barcode-scanner";

export default function BarcodeScanner({ onDetected, width = 300, height = 300 }) {
  const [data, setData] = useState("Tidak ada hasil");

  const handleUpdate = (err, result) => {
    if (err) return
    if (result) {
      setData(result.text);       // simpan sementara untuk ditampilkan
      onDetected(result.text);    // kirim hasil ke parent
    } 
  };

  return (
    <div className="p-4">
      <h2 className="font-bold mb-2">Scan Barcode / QR</h2>
      <BarcodeScannerComponent
        width={width}
        height={height}
        onUpdate={handleUpdate}
      />
      <p className="mt-2">Hasil: {data}</p>
    </div>
  );
}

