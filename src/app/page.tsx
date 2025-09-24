export default function HomePage() {
  return (
    <main className="font-sans">
      {/* Hero Section */}
      <section className="p-8 text-center bg-amber-50 space-y-4">
        <h1 className="text-5xl font-bold">Welcome to CozyHome Furniture</h1>
        <p className="text-gray-700">
          Stylish, modern, and comfortable furniture for every corner of your home.
        </p>
        <img
          src="https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=900"
          alt="Furniture Hero"
          className="mx-auto mt-6 rounded-xl shadow-lg"
        />
      </section>

      {/* About Section */}
      <section className="p-8 text-center bg-white space-y-4">
        <h2 className="text-4xl font-bold">About Us</h2>
        <p className="mx-auto max-w-2xl text-gray-600">
          At CozyHome, we craft furniture that combines comfort and elegance.
          From living rooms to bedrooms, our designs bring warmth and style into your everyday life.
        </p>
        <img
          src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800"
          alt="About Furniture Shop"
          className="mx-auto mt-6 rounded-xl shadow-lg"
        />
      </section>

      {/* Contact Section */}
      <section className="p-8 mx-auto max-w-md bg-amber-50 space-y-6">
        <h2 className="text-4xl font-bold text-center">Contact Us</h2>
        <img
          src="https://images.unsplash.com/photo-1616627564521-6fba9f62e36a?w=800"
          alt="Contact Furniture"
          className="mx-auto mb-6 rounded-xl shadow-lg"
        />
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-2 w-full border rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-2 w-full border rounded"
          />
          <textarea
            placeholder="Your Message"
            className="p-2 w-full border rounded"
          ></textarea>
          <button
            type="submit"
            className="px-4 py-2 w-full text-white bg-amber-600 rounded"
          >
            Send
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="p-4 mt-12 text-center border-t">
        <p className="text-gray-600">© 2025 CozyHome Furniture. All rights reserved.</p>
      </footer>
    </main>
  );
}
