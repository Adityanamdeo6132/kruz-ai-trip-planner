"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  MessageSquare,
  Send,
  MapPin,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // This is currently a front-end demo.
    // A backend or email service is needed to deliver messages.
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-gray-50 px-5 py-16">

      <section className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">

          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-5">
            <MessageSquare size={16} />
            We'd love to hear from you
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Get in Touch
          </h1>

          <p className="text-gray-500 mt-5 max-w-2xl mx-auto text-lg">
            Have a question, suggestion or feedback about Kruz.ai?
            Send us a message. We're here to help.
          </p>

        </div>

        <div className="grid md:grid-cols-5 gap-8">

          {/* Contact Information */}
          <div className="md:col-span-2 bg-linear-to-br from-blue-700 to-indigo-800 rounded-3xl p-8 text-white">

            <h2 className="text-2xl font-bold mb-4">
              Let's Talk!
            </h2>

            <p className="text-blue-100 mb-10">
              Whether you're planning your next adventure or have
              ideas to improve Kruz.ai, we'd love to hear from you.
            </p>

            <div className="space-y-7">

              <div className="flex items-start gap-4">
                <div className="bg-white/15 p-3 rounded-xl">
                  <Mail size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-blue-100 text-sm mt-1">
                    Contact information coming soon.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/15 p-3 rounded-xl">
                  <MessageSquare size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">Feedback</h3>
                  <p className="text-blue-100 text-sm mt-1">
                    Share your ideas and suggestions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/15 p-3 rounded-xl">
                  <MapPin size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">Platform</h3>
                  <p className="text-blue-100 text-sm mt-1">
                    Kruz.ai — Your AI Trip Planner
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-16 border-t border-white/20 pt-6">
              <p className="text-sm text-blue-100">
                Your next adventure starts with Kruz.ai.
              </p>
            </div>

          </div>

          {/* Contact Form */}
          <div className="md:col-span-3 bg-white rounded-3xl p-8 shadow-sm border border-gray-100">

            {submitted ? (

              <div className="text-center py-16">

                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-5" />

                <h2 className="text-2xl font-bold text-gray-900">
                  Demo Submission Complete!
                </h2>

                <p className="text-gray-500 mt-3">
                  This form is currently a demonstration.
                  Your message has not been sent.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-7 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                >
                  Send Another Message
                </button>

              </div>

            ) : (

              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Send Us a Message
                </h2>

                <p className="text-gray-500 mb-8">
                  Fill out the form below.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Name
                    </label>

                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Subject
                    </label>

                    <input
                      type="text"
                      required
                      placeholder="What is this regarding?"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Message
                    </label>

                    <textarea
                      required
                      rows={5}
                      placeholder="Write your message here..."
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                  >
                    Send Message
                    <Send size={18} />
                  </button>

                </form>
              </>

            )}

          </div>

        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16">

          <h3 className="text-2xl font-bold text-gray-900">
            Ready to plan your next trip?
          </h3>

          <Link
            href="/"
            className="inline-flex items-center gap-2 mt-6 bg-blue-600 text-white px-7 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Explore Kruz.ai
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

    </main>
  );
}