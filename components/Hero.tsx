"use client"

import React from 'react';
import Image from 'next/image';

const HeroSection = () => {
  return (
    <section className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12 md:py-16 lg:py-24">
          {/* Left: text */}
          <div className="text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              Connecting Widows with Care, Resources and Hope
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-xl mx-auto md:mx-0">
              We reach widows in remote communities with vital supplies, medical support and compassionate care — restoring dignity and building community.
            </p>

            <div className="mt-6 flex items-center justify-center md:justify-start">
              <a href="/donate" className="inline-flex items-center px-5 py-3 bg-emerald-600 text-white rounded-lg shadow hover:bg-emerald-500 font-semibold">Donate</a>
            </div>

            <div className="mt-6 text-sm text-slate-500 max-w-lg">
              <strong className="text-slate-700">Since 2023 —</strong> Thousands of items distributed and lives touched through focused community outreach.
            </div>
          </div>

          {/* Right: decorative image */}
          <div className="hidden md:flex items-center justify-center">
            <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-xl ring-1 ring-emerald-100">
              <Image src="/assets/hero_abstract_bg.png" alt="Decorative" width={720} height={520} className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

