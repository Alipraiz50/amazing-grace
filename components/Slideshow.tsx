"use client";
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

import Image1 from "../public/assets/image13.jpeg";
import Image2 from "../public/assets/image5.jpeg";
import Image3 from "../public/assets/image12.jpg";
import Image4 from "../public/assets/image3.jpg";
import Image6 from "../public/assets/image7.jpeg";


const ImageSlideshow = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slides = [
    {
      image: Image1,
      description: ""
    },
    {
      image: Image2,
      description: ""
    },
    {
      image: Image3,
      description: ""
    },
    {
      image: Image4,
      description: ""
    },
   
    {
      image: Image6,
      description: ""
    },
    
  ];

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval> | null = null;
    if (isAutoPlaying) {
      intervalId = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => {
      if (intervalId !== null) {
        clearInterval(intervalId);
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, isAutoPlaying]);

  const previousSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
  <section className="relative w-full mt-6">
    <div className="site-hero rounded-xl overflow-hidden relative h-[48vh] sm:h-[56vh] md:h-[64vh] lg:h-[72vh]">
        <div className="absolute inset-0">
          <Image
            src={slides[currentIndex].image}
            alt={slides[currentIndex].description || `slide-${currentIndex}`}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

          <div className="absolute left-4 sm:left-6 bottom-6 sm:bottom-10 text-white max-w-xl bg-black/25 backdrop-blur rounded-lg p-3 sm:p-5 shadow-lg">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Amazing Grace Widows Outreach</h2>
          <p className="mt-2 text-sm sm:text-base opacity-90">Providing care, empowerment and community to widows.</p>
          <div className="mt-4">
            <a href="/contact" className="inline-flex items-center px-5 py-3 rounded-md bg-emerald-600 text-white text-sm font-semibold shadow hover:bg-emerald-500">Contact</a>
          </div>
        </div>

        {/* Controls */}
        <button onClick={previousSlide} aria-label="Previous" className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/20 transition shadow">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button onClick={nextSlide} aria-label="Next" className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/20 transition shadow">
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="absolute left-1/2 transform -translate-x-1/2 bottom-6 flex items-center gap-2">
          {slides.map((_, index) => (
            <button key={index} onClick={() => goToSlide(index)} aria-label={`Go to ${index + 1}`} className={`w-3 h-3 rounded-full transition-all ${index === currentIndex ? 'bg-emerald-500 scale-110 shadow' : 'bg-white/50'}`} />
          ))}
        </div>

        <button onClick={() => setIsAutoPlaying(!isAutoPlaying)} className="absolute top-4 right-4 bg-white/10 text-white px-3 py-1 rounded-full text-sm">
          {isAutoPlaying ? 'Pause' : 'Play'}
        </button>
      </div>
    </section>
  );
};

export default ImageSlideshow;