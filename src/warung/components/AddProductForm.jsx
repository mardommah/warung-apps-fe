import { useState } from "react";

export default function AddProductForm({ barcode, onSave, onCancel }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ barcode, name, price: parseInt(price) });
    setName("");
    setPrice("");
  };

  return (
    <div className="p-4 bg-white shadow rounded m-4 max-w-md">
      <h2 className="font-bold mb-2">Tambah Produk Baru</h2>
      <p className="mb-2">Barcode: {barcode}</p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          type="text"
          placeholder="Nama Produk"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Harga Produk"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          className="border p-2 rounded"
        />
        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded">Simpan</button>
          <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-400 text-white rounded">Batal</button>
        </div>
      </form>
    </div>
  );
}
