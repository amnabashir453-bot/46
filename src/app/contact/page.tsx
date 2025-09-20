export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-green-100 to-teal-100 flex flex-col items-center">
      {/* Navbar */}
      <nav className="w-full flex justify-between items-center px-8 py-4 bg-red-500 text-white font-bold shadow-md">
        <h1 className="text-2xl">🍴 FoodExpress</h1>
        <div className="flex gap-6">
          <a href="/" className="hover:text-yellow-300">Home</a>
          <a href="/about" className="hover:text-yellow-300">About</a>
          <a href="/contact" className="hover:text-yellow-300">Contact</a>
        </div>
      </nav>

      {/* Content */}
      <main className="flex-1 flex flex-col justify-center items-center text-center px-6">
        <h2 className="text-3xl font-bold text-red-600 mb-4">Contact Us</h2>
        <p className="text-lg text-gray-700 mb-6 max-w-xl">
          Have questions or feedback? Reach out to us at{" "}
          <span className="font-semibold text-red-500">support@foodexpress.com</span>
        </p>
        {/* Image Option */}
        <img
          src="/food3.jpg"
          alt="Contact Food"
          className="rounded-2xl shadow-lg w-80 h-60 object-cover border-4 border-green-400"
        />
      </main>

      {/* Footer */}
      <footer className="w-full bg-red-500 text-white py-4 text-center font-semibold">
        © 2025 FoodExpress. All rights reserved.
      </footer>
    </div>
  );
}
