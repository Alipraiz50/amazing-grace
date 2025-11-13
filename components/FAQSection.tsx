"use client"
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What support services do you offer for newly widowed individuals?",
      answer: "We provide a range of support services including one-on-one grief counseling, weekly support groups, financial planning assistance, and practical help with paperwork and administrative tasks. Our trained counselors are available both in-person and virtually to provide emotional support during this difficult transition."
    },
    {
      question: "How do I join a support group?",
      answer: "You can join our support groups by registering through our website or calling our helpline. Groups meet both in-person and online, with separate groups for different age ranges and circumstances. New members can join at any time, and your first session is always welcomed with care and understanding."
    },
    {
      question: "I'm struggling with finances after losing my spouse. Can you help?",
      answer: "Yes, we offer free financial guidance through our network of certified financial advisors who specialize in helping widowed individuals. They can assist with understanding benefits, insurance claims, estate planning, budgeting, and creating a sustainable financial plan for your future."
    },
    {
      question: "Is there help available for my children who are grieving?",
      answer: "We offer specialized grief support programs for children and teens, including age-appropriate support groups, individual counseling, and family therapy sessions. Our child grief specialists can help your children process their loss while providing you with tools to support them at home."
    },
    {
      question: "When is the right time to seek support?",
      answer: "There is no 'right' time to seek support - everyone's grief journey is different. You can reach out to us immediately after your loss or months/years later. Our services are available whenever you feel ready to connect, and you can engage with our community at your own pace."
    },
    {
      question: "How can I connect with other widows in my area?",
      answer: "We facilitate local community connections through our peer support program, social events, and monthly meetups. Our online community platform also allows you to connect with others who understand your experience, while our local chapters organize regular in-person gatherings."
    }
  ];

  

  return (
    // Full-bleed background with constrained inner content for readability
    <section className="w-full bg-black py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="bg-black border-gray-800 w-full rounded-xl">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-left gap-4">
            <div>
              <CardTitle className="text-3xl font-bold text-green-400 mb-2">
                Frequently Asked Questions
              </CardTitle>
              <p className="text-green-500">
                Find answers to common questions about our support services and community
              </p>
            </div>

            <div className="flex-shrink-0">
              
            </div>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full px-4 py-4 flex justify-between items-center text-left hover:bg-gray-800 transition-colors"
                  >
                    <span className="text-green-400 font-medium pr-8">{faq.question}</span>
                    {openIndex === index ? (
                      <ChevronUp className="flex-shrink-0 text-green-500" size={20} />
                    ) : (
                      <ChevronDown className="flex-shrink-0 text-green-500" size={20} />
                    )}
                  </button>
                  <div 
                    className={`px-4 overflow-hidden transition-all duration-200 ease-in-out ${
                      openIndex === index 
                        ? 'max-h-96 py-4' 
                        : 'max-h-0 py-0'
                    }`}
                  >
                    <p className="text-green-500 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Donate handled on /donate page now */}
    </section>
  );
};

export default FAQSection;