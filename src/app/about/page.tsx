export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 to-orange-100 flex flex-col items-center">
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
        <h2 className="text-3xl font-bold text-red-600 mb-4">About Us</h2>
        <p className="text-lg text-gray-700 mb-6 max-w-xl">
          FoodExpress is your go-to platform for quick, reliable, and delicious food delivery.
          We partner with top restaurants to bring you the best meals.
        </p>
        {/* Image Option */}
        <img
          src="/food2.jpg"
          alt="About Food"
          className="rounded-2xl shadow-lg w-80 h-60 object-cover border-4 border-yellow-400"
        />
      </main>

      {/* Footer */}
      <footer className="w-full bg-red-500 text-white py-4 text-center font-semibold">
        © 2025 FoodExpress. All rights reserved.
      </footer>
    </div>
  );
}
