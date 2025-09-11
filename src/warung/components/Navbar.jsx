export default function Navbar({ cartCount }) {
  return (
    <nav className="bg-green-600 text-white px-4 py-2 flex justify-between items-center">
      <h1 className="text-lg font-bold">Warung App</h1>
      <div>🛒 Keranjang: {cartCount}</div>
    </nav>
  );
}
