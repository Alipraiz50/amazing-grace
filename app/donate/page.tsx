"use client"
import React from 'react';
import DonateCard from '@/components/donate';

const DonatePage = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center text-green-300 mb-8">Get Involved — Donate</h1>
        <DonateCard />
      </div>
    </main>
  );
};

export default DonatePage;
