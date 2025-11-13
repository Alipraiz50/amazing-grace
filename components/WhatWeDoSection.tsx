"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState, useEffect } from "react";

const WhatWeDoSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const texts = [
    "We specialize in transforming complex challenges into elegant solutions. Our team of experts combines cutting-edge technology with creative innovation to deliver exceptional results for our clients.",
   "We specialize in transforming complex challenges into elegant solutions. Our team of experts combines cutting-edge technology with creative innovation to deliver exceptional results for our clients.",
   "We specialize in transforming complex challenges into elegant solutions. Our team of experts combines cutting-edge technology with creative innovation to deliver exceptional results for our clients.",
   "We specialize in transforming complex challenges into elegant solutions. Our team of experts combines cutting-edge technology with creative innovation to deliver exceptional results for our clients.",
   "We specialize in transforming complex challenges into elegant solutions. Our team of experts combines cutting-edge technology with creative innovation to deliver exceptional results for our clients.",
   "We specialize in transforming complex challenges into elegant solutions. Our team of experts combines cutting-edge technology with creative innovation to deliver exceptional results for our clients.",
   "We specialize in transforming complex challenges into elegant solutions. Our team of experts combines cutting-edge technology with creative innovation to deliver exceptional results for our clients.",
  ];
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  useEffect(() => {
    setIsVisible(true);

    const interval = setInterval(() => {
      setIsVisible(false);
      
      setTimeout(() => {
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        setIsVisible(true);
      }, 500);
      
    }, 4000);

    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    // Full-bleed background with constrained inner content for readability
    <section className="w-full bg-black py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="bg-gradient-to-br from-black to-gray-900 border-gray-800 w-full rounded-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl font-bold text-green-400">Mission Statement</CardTitle>
          </CardHeader>
          <CardContent className="text-center max-w-3xl mx-auto h-32">
            <p 
              className={`text-lg leading-relaxed transition-opacity duration-500 text-green-500 ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {texts[currentTextIndex]}
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default WhatWeDoSection;