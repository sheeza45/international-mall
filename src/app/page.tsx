"use client";

import { useState } from "react";

type Product = { id: number; name: string; price: number; brand: string };

export default function Page() {
  const [cart, setCart] = useState<Product[]>([]);
  const [chat, setChat] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });

  const products: Product[] = [
    { id: 1, name: "Zara Jacket", price: 120, brand: "Zara" },
    { id: 2, name: "Nike Air Shoes", price: 250, brand: "Nike" },
    { id: 3, name: "Apple iPhone 15", price: 1200, brand: "Apple" },
    { id: 4, name: "Gucci Handbag", price: 800, brand: "Gucci" },
  ];

  const brands = ["Zara", "H&M", "Nike", "Adidas", "Apple", "Samsung", "Gucci", "Prada"];

  const addToCart = (product: Product) => setCart([...cart, product]);

  const handleSend = () => {
    if (!input) return;
    let reply = "🤖 Welcome to Sheeza Global Mall!";
    if (input.toLowerCase().includes("offer")) reply = "🎉 Flat 30% OFF on Zara & Nike!";
    if (input.toLowerCase().includes("time")) reply = "⏰ Mall Timings: 9:00 AM – 12 Midnight";
    if (input.toLowerCase().includes("food")) reply = "🍔 Food Court: McDonald’s, KFC, Starbucks.";
    setChat([...chat, "🧑 You: " + input, reply]);
    setInput("");
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thanks ${contactForm.name}, we received your message!`);
    setContactForm({ name: "", email: "", message: "" });
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="bg-blue-800 text-white p-6 text-center">
        <h1 className="text-5xl font-bold">🌍 Sheeza Global Mall</h1>
        <p className="text-lg">International Shopping & Lifestyle Destination</p>
      </header>

      {/* About Mall */}
      <section className="p-6 text-center">
        <h2 className="text-3xl font-semibold mb-3 text-blue-800">About Sheeza Mall</h2>
        <p>
          Sheeza Global Mall is an international shopping hub featuring luxury brands,
          food courts, entertainment zones, and seasonal events worldwide. Open daily
          from <strong>9 AM – 12 Midnight</strong>.
        </p>
      </section>

      {/* Global Brands */}
      <section className="p-6 bg-blue-100 rounded-xl mx-6 my-6 shadow">
        <h2 className="text-3xl font-semibold mb-4 text-blue-800">🌐 Our Global Brands</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {brands.map((brand, i) => (
            <div key={i} className="bg-white p-4 rounded shadow text-center font-semibold text-lg">
              {brand}
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="p-6">
        <h2 className="text-3xl font-semibold mb-4 text-blue-800">🛍️ Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((p) => (
            <div key={p.id} className="bg-white p-4 rounded shadow">
              <h3 className="text-xl font-semibold text-blue-800">{p.name}</h3>
              <p className="text-gray-600">Brand: {p.brand}</p>
              <p className="font-bold">${p.price}</p>
              <button
                onClick={() => addToCart(p)}
                className="mt-2 bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Shopping Cart */}
      <section className="p-6 bg-blue-50 rounded-xl mx-6 my-6 shadow">
        <h2 className="text-3xl font-semibold mb-3 text-blue-800">🛒 Your Cart</h2>
        {cart.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          <ul>
            {cart.map((item, i) => (
              <li key={i} className="flex justify-between border-b py-2">
                <span>
                  {item.name} ({item.brand})
                </span>
                <span>${item.price}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="font-bold mt-3 text-blue-800">Total: ${total}</p>
        {cart.length > 0 && (
          <button className="mt-3 bg-blue-800 text-white px-6 py-2 rounded hover:bg-blue-700">
            Pay Now
          </button>
        )}
      </section>

      {/* Special Offers */}
      <section className="p-6 text-center">
        <h2 className="text-3xl font-semibold mb-2 text-blue-800">🎉 Special Offers & Events</h2>
        <p>Black Friday, Summer Sale & Seasonal Discounts on top brands!</p>
      </section>

      {/* Food & Entertainment */}
      <section className="p-6 bg-blue-50 rounded-xl mx-6 my-6 shadow text-center">
        <h2 className="text-3xl font-semibold mb-2 text-blue-800">🍴 Food Court & Entertainment</h2>
        <p>McDonald’s, KFC, Starbucks, Cinemas, Gaming Arcade, Kids Play Area.</p>
      </section>

      {/* Chatbot */}
      <section className="p-6">
        <h2 className="text-2xl font-semibold mb-3 text-blue-800">💬 Virtual Assistant</h2>
        <div className="border rounded p-4 h-48 overflow-y-auto bg-white mb-2">
          {chat.map((msg, i) => (
            <p key={i}>{msg}</p>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 border rounded p-2"
            placeholder="Ask about offers, mall timings, or help..."
          />
          <button
            onClick={handleSend}
            className="bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Send
          </button>
        </div>
      </section>

      {/* Contact Form */}
      <section className="p-6 bg-blue-50 rounded-xl mx-6 my-6 shadow">
        <h2 className="text-3xl font-semibold mb-3 text-blue-800">📬 Contact Us</h2>
        <form onSubmit={handleContactSubmit} className="space-y-3 max-w-md mx-auto">
          <input
            type="text"
            placeholder="Name"
            className="w-full p-2 rounded border"
            value={contactForm.name}
            onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 rounded border"
            value={contactForm.email}
            onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
          />
          <textarea
            placeholder="Message"
            className="w-full p-2 rounded border"
            value={contactForm.message}
            onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
          />
          <button
            type="submit"
            className="bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-blue-800 text-white text-center p-4 mt-6 space-y-2">
        <p>© 2025 Sheeza Global Mall | Created by <strong>Sheeza</strong></p>
        <p>Email: support@sheezamall.com | Phone: +92 300 1234567</p>
        <p>Follow us on: Facebook | Instagram | Twitter</p>
      </footer>
    </div>
  );
}
