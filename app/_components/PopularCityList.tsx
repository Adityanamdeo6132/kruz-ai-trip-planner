"use client";

import React from "react";
import Image from "next/image";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";

export function PopularCityList(): React.JSX.Element {
  const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <section className="w-full py-20">
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-2">
          Discover the world
        </p>

        <h2 className="text-2xl md:text-4xl font-bold text-neutral-900 dark:text-white">
          Popular Destinations to Explore
        </h2>

        <p className="mt-3 text-neutral-500 dark:text-neutral-400 max-w-2xl">
          From iconic cities to peaceful escapes, discover destinations
          worth adding to your next adventure.
        </p>
      </div>

      <Carousel items={cards} />
    </section>
  );
}

const DestinationContent = ({
  destination,
}: {
  destination: string;
}) => {
  return (
    <div className="bg-neutral-100 dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4">
      <h3 className="text-2xl md:text-3xl font-bold text-neutral-800 dark:text-white mb-4">
        Discover {destination}
      </h3>

      <p className="text-neutral-600 dark:text-neutral-300 text-base md:text-xl max-w-3xl mx-auto">
        Explore famous attractions, local culture, delicious food,
        beautiful landscapes and unforgettable experiences. Let Kruz.ai
        help you plan your journey with a personalized itinerary.
      </p>
    </div>
  );
};

const data = [
  {
    category: "Paris, France",
    title: "Discover the Eiffel Tower, Louvre Museum and charming Parisian streets.",
    src: "https://images.unsplash.com/photo-1742987677743-68bb4da14fde?q=80&w=900&auto=format&fit=crop",
    content: <DestinationContent destination="Paris" />,
  },
  {
    category: "New York, USA",
    title: "Experience Times Square, Central Park and the energy of New York City.",
    src: "https://images.unsplash.com/photo-1595901688281-9cef114adb0b?q=80&w=900&auto=format&fit=crop",
    content: <DestinationContent destination="New York" />,
  },
  {
    category: "Tokyo, Japan",
    title: "Explore Shibuya Crossing, traditional temples and Japanese culture.",
    src: "https://images.unsplash.com/photo-1574236170880-fbbca132d83d?q=80&w=900&auto=format&fit=crop",
    content: <DestinationContent destination="Tokyo" />,
  },
  {
    category: "Rome, Italy",
    title: "Visit the Colosseum, Vatican City and beautiful historic streets.",
    src: "https://images.unsplash.com/photo-1603199766980-fdd4ac568a11?q=80&w=900&auto=format&fit=crop",
    content: <DestinationContent destination="Rome" />,
  },
  {
    category: "Dubai, UAE",
    title: "Experience the Burj Khalifa, luxury attractions and desert adventures.",
    src: "https://images.unsplash.com/photo-1528702748617-c64d49f918af?q=80&w=900&auto=format&fit=crop",
    content: <DestinationContent destination="Dubai" />,
  },
  {
    category: "Agra, India",
    title: "Discover the Taj Mahal and the rich history of India's Mughal heritage.",
    src: "https://images.unsplash.com/photo-1561359313-0639aad49ca6?q=80&w=900&auto=format&fit=crop",
    content: <DestinationContent destination="Agra" />,
  },
  {
    category: "Bali, Indonesia",
    title: "Enjoy tropical beaches, beautiful temples and peaceful island escapes.",
    src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=900&auto=format&fit=crop",
    content: <DestinationContent destination="Bali" />,
  },
  {
    category: "Switzerland",
    title: "Explore the Swiss Alps, scenic villages and breathtaking mountain views.",
    src: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=900&auto=format&fit=crop",
    content: <DestinationContent destination="Switzerland" />,
  },
];