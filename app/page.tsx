"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage: "url(/real-estate-bg.jpg)",
        }}
      ></div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/80"></div>

      {/* Animated Gradient Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-3xl pointer-events-none animate-shimmer"></div>
      <div
        className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-blue-500/10 to-transparent rounded-full blur-3xl pointer-events-none animate-shimmer"
        style={{ animationDelay: "0.5s" }}
      ></div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* Main Heading */}
        <div className="text-center mb-8 max-w-4xl mt-5">
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter mb-6">
            <span
              className="inline-block animate-fade-in-up font-mono tracking-widest"
              style={{ animationDelay: "0.2s" }}
            >
              Coming
            </span>{" "}
            <span
              className=" font-mono tracking-widest inline-block animate-fade-in-up bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent"
              style={{ animationDelay: "0.4s" }}
            >
              Soon
            </span>
          </h1>
        </div>

        {/* Subheading */}
        <p
          className="text-xl sm:text-2xl text-gray-300 max-w-2xl mx-auto mb-4 animate-fade-in-up font-mono tracking-widest"
          style={{ animationDelay: "0.6s" }}
        >
          Discover Your Dream Property
        </p>

        <p
          className="text-base sm:text-lg text-gray-400 max-w-5xl mx-auto mb-12 animate-fade-in-up leading-relaxed font-mono italic"
          style={{ animationDelay: "0.8s" }}
        >
          We&apos;re launching an exclusive real estate platform designed to
          connect you with premium properties and investment opportunities in
          the most sought-after locations.
        </p>

        {/* Animated Divider */}
        <div
          className="w-16 h-1 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full mb-12 animate-scale-in"
          style={{ animationDelay: "1s" }}
        ></div>

        {/* Email Signup */}
        <div
          className="w-full max-w-md animate-fade-in-up"
          style={{ animationDelay: "1.2s" }}
        >
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all backdrop-blur-sm"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
            >
              {submitted ? "✓ Notified" : "Notify Me"}
            </button>
          </form>
          {submitted && (
            <p className="text-center text-amber-400 text-sm mt-3 animate-fade-in-up">
              Thanks! We&apos;ll be in touch soon.
            </p>
          )}
        </div>

        {/* Features */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-20 max-w-4xl animate-fade-in-up"
          style={{ animationDelay: "1.4s" }}
        >
          <div className="text-center">
            <div className="text-3xl mb-2">🏠</div>
            <h3 className="font-semibold text-lg mb-2 font-mono tracking-widest">Premium Properties</h3>
            <p className="text-gray-400 text-sm">
              Handpicked luxury homes and investments
            </p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">📊</div>
            <h3 className="font-semibold text-lg mb-2 font-mono tracking-widest">Market Insights</h3>
            <p className="text-gray-400 text-sm">
              Real-time data and investment analysis
            </p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🤝</div>
            <h3 className="font-semibold text-lg mb-2 font-mono tracking-widest">Expert Support</h3>
            <p className="text-gray-400 text-sm">
              Dedicated agents and personalized service
            </p>
          </div>
        </div>

        {/* Loading dots */}
        <div className="flex gap-2 mt-20">
          <div
            className="w-2 h-2 bg-amber-400 rounded-full animate-bounce"
            style={{ animationDelay: "0s" }}
          ></div>
          <div
            className="w-2 h-2 bg-amber-400 rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></div>
          <div
            className="w-2 h-2 bg-amber-400 rounded-full animate-bounce"
            style={{ animationDelay: "0.4s" }}
          ></div>
        </div>
      </div>
    </main>
  );
}
