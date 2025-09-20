export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 via-red-100 to-pink-100 flex flex-col items-center justify-center">
      {/* Navbar */}
      <nav className="w-full flex justify-between items-center px-8 py-4 bg-red-600 text-white font-bold shadow-lg">
        <h1 className="text-2xl tracking-wide">🍴 FoodExpress</h1>
        <div className="flex gap-6">
          <a href="/" className="hover:text-yellow-300">Home</a>
        </div>
      </nav>

      {/* Content */}
      <main className="flex flex-col justify-center items-center text-center px-6 py-12">
        <h2 className="text-5xl font-extrabold text-red-600 mb-4 drop-shadow-md">
          Welcome to FoodExpress 🚀
        </h2>
        <p className="text-lg text-gray-700 mb-8 max-w-xl">
          Delicious meals, delivered fast to your doorstep.
        </p>

        {/* Sirf Image Option */}
        <img
          src="/food1.jpg"
          alt="Delicious Food"
          className="rounded-3xl shadow-2xl w-[350px] h-[250px] object-cover border-4 border-red-400 hover:scale-105 transition-transform duration-500"
        />
      </main>

      {/* Footer */}
      <footer className="w-full bg-red-600 text-white py-4 text-center font-semibold">
        © 2025 FoodExpress. All rights reserved.
      </footer>
    </div>
  );
}
