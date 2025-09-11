export default function ProductList({ products, addToCart }) {
  return (
    <div className="grid grid-cols-2 gap-4 p-4">
      {products.map((product) => (
        <div key={product.id} className="border p-3 rounded-lg shadow">
          <h2 className="font-bold">{product.name}</h2>
          <p>Rp {product.price.toLocaleString()}</p>
          <button
            onClick={() => addToCart(product)}
            className="mt-2 px-3 py-1 bg-green-500 text-white rounded"
          >
            Tambah
          </button>
        </div>
      ))}
    </div>
  );
}
