export default function Cart({ cart, addToCart, removeFromCart }) {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="p-4 border-t">
      <h2 className="font-bold mb-2">Keranjang</h2>
      {cart.length === 0 ? (
        <p>Keranjang kosong</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center mb-2 border-b pb-2"
            >
              <div>
                <p className="font-semibold">{item.name}</p>
                <p>
                  Rp {item.price.toLocaleString()} x {item.quantity} ={" "}
                  <span className="font-bold">
                    Rp {(item.price * item.quantity).toLocaleString()}
                  </span>
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="px-2 py-1 bg-red-500 text-white rounded"
                >
                  -
                </button>
                <button
                  onClick={() => addToCart(item)}
                  className="px-2 py-1 bg-green-500 text-white rounded"
                >
                  +
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <h3 className="mt-3 font-bold">Total: Rp {total.toLocaleString()}</h3>
    </div>
  );
}
