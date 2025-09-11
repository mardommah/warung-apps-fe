import { useState } from "react";
import BarcodeScannerComponent from "react-qr-barcode-scanner";

export default function BarcodeScanner({ onDetected }) {
  const [data, setData] = useState("Tidak ada hasil");

  return (
    <div className="p-4">
      <h2 className="font-bold mb-2">Scan Barcode / QR</h2>
      <BarcodeScannerComponent
        width={300}
        height={300}
        onUpdate={(err, result) => {
          if (result) {
            setData(result.text);
            onDetected(result.text);
          }
        }}
      />
      <p className="mt-2">Hasil: {data}</p>
    </div>
  );
}
