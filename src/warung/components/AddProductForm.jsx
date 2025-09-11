import { useState } from "react";

export default function AddProductForm({ barcode, onSave, onCancel }) {
  const [form, setForm] = useState({ name: "", price: "" });

  function handleSubmit(e) {
    e.preventDefault();
    onSave({ ...form, barcode });
    setForm({ name: "", price: "" });
  }

  return (
    <div className="p-4 bg-white shadow rounded m-4">
      <h2 className="font-bold mb-2">Tambah Produk Baru</h2>
      <p className="mb-2">Barcode: {barcode}</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nama Produk"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 w-full mb-2"
          required
        />
        <input
          type="number"
          placeholder="Harga Produk"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="border p-2 w-full mb-2"
          required
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="px-4 py-2 bg-green-500 text-white rounded"
          >
            Simpan
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-400 text-white rounded"
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  );
}
