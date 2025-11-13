"use client"
import { FC, } from 'react';
import { Card, CardContent } from "@/components/ui/card";

interface CardInfo {
  
  title: string;
  content: string;
}

const AboutPage: FC = () => {
  const cards: CardInfo[] = [
    {
      title: "Our Mission",
      content: "The Mission Of Amazing Grace Outreach is to put a smile on the faces of widows every festive season by supporting them with essential items such as bags of rice,fabrics,clothing,medical supplies,cash and to also give them spiritual and emotional Support."
    },
    {
      title: "What We Have Achieved So Far",
      content: "Join our vibrant community of strong individuals who understand your journey. Through regular meetups, support groups, and social events, we create spaces where meaningful connections and lasting friendships develop."
    },
    {
      title: "Target Areas",
      content: "Every journey is unique, and our dedicated counselors provide one-on-one support tailored to your specific needs. From emotional guidance to practical assistance, we're here to help you navigate this new chapter in your life."
    },
    {
      title: "Regular Events",
      content: "We organize workshops, social gatherings, and educational sessions throughout the year. These events provide opportunities for learning, sharing, and building connections with others who understand your experience."
    },
    {
      title: "Resources & Education",
      content: "Access our comprehensive collection of resources, including financial guidance, legal information, grief support materials, and practical life skills workshops. We empower you with knowledge and tools for moving forward."
    },
  ];

  return (
    <div className="bg-gradient-to-b from-emerald-50 to-white py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4 sm:mb-6">About Amazing Grace Widows Outreach</h1>
          <div className="mx-auto mb-4 h-1 w-28 rounded-full bg-emerald-200 shadow-sm" />
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto px-4">
            Since 2023 we have ministered to widows spiritually, emotionally and physically in rural communities across Nigeria.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {cards.map((card, index) => (
            <Card
              key={index}
              className="bg-white hover:shadow-2xl transition-transform transform hover:-translate-y-1 hover:scale-105 border border-gray-100 rounded-xl"
            >
              <CardContent className="p-5 sm:p-6">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 p-3 rounded-full bg-gradient-to-r from-emerald-300 to-emerald-500 text-white shadow-md flex items-center justify-center w-12 h-12">
                    <span className="text-lg">🤝</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-semibold mb-3 text-slate-900">
                    {card.title}
                  </h2>
                  <p className="leading-relaxed text-slate-600">
                    {card.content}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;