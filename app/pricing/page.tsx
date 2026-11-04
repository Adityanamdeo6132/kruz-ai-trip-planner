import Link from "next/link";
import {
  Check,
  X,
  Sparkles,
  Plane,
  ArrowRight,
} from "lucide-react";

const plans = [
  {
    name: "Free",
    description: "Everything you need to start exploring.",
    price: "₹0",
    period: "forever",
    features: [
      "AI-powered trip generation",
      "Personalized travel itineraries",
      "Estimated travel budgets",
      "Destination recommendations",
      "Save and manage your trips",
    ],
    unavailable: ["Priority support"],
    popular: false,
  },
  {
    name: "Premium",
    description: "For travellers who want more from every journey.",
    price: "Coming Soon",
    period: "",
    features: [
      "Higher AI trip-generation limits",
      "Personalized travel itineraries",
      "Detailed budget estimates",
      "Destination recommendations",
      "Save and manage your trips",
      "Priority support",
    ],
    unavailable: [],
    popular: true,
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-5 py-16">

      <section className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">

          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-5">
            <Sparkles size={16} />
            Simple and transparent pricing
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Choose Your Travel Plan
          </h1>

          <p className="text-gray-500 mt-5 max-w-2xl mx-auto text-lg">
            Plan smarter, explore more and create unforgettable
            journeys with your AI travel assistant, Kruz.ai.
          </p>

        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

          {plans.map((plan) => (

            <div
              key={plan.name}
              className={`relative bg-white rounded-3xl p-8 border shadow-sm ${
                plan.popular
                  ? "border-blue-600 shadow-xl"
                  : "border-gray-200"
              }`}
            >

              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold">
                  Coming Soon
                </span>
              )}

              <div className="flex items-center gap-3 mb-5">

                <div className="bg-blue-100 p-3 rounded-xl">
                  {plan.popular ? (
                    <Sparkles className="text-blue-700" size={25} />
                  ) : (
                    <Plane className="text-blue-700" size={25} />
                  )}
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {plan.name}
                  </h2>

                  <p className="text-sm text-gray-500">
                    {plan.description}
                  </p>
                </div>

              </div>

              <div className="my-8">

                <span className="text-4xl font-bold text-gray-900">
                  {plan.price}
                </span>

                {plan.period && (
                  <span className="text-gray-500 ml-2">
                    / {plan.period}
                  </span>
                )}

              </div>

              <Link
                href={plan.popular ? "/contact-us" : "/"}
                className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold transition ${
                  plan.popular
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                }`}
              >
                {plan.popular ? "Get Updates" : "Start Planning"}
                <ArrowRight size={18} />
              </Link>

              <div className="border-t border-gray-100 mt-8 pt-7">

                <h3 className="font-semibold text-gray-900 mb-5">
                  What's included
                </h3>

                <div className="space-y-4">

                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-gray-600"
                    >
                      <Check
                        size={19}
                        className="text-green-600 shrink-0"
                      />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}

                  {plan.unavailable.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-gray-400"
                    >
                      <X size={19} className="shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16">

          <h3 className="text-2xl font-bold text-gray-900">
            Ready for your next adventure?
          </h3>

          <p className="text-gray-500 mt-3">
            Let Kruz.ai turn your travel ideas into personalized plans.
          </p>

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