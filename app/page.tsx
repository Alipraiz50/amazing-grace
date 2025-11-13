import FAQSection from "@/components/FAQSection";
import HeroSection from "@/components/Hero";
import ImageSlideshow from "@/components/Slideshow";
import TeamSection from "@/components/TeamSection";
import WhatWeDoSection from "@/components/WhatWeDoSection";


export default function Home() {
    return (
      <div>
       <HeroSection/>
       <ImageSlideshow/>
       <TeamSection/>
       <WhatWeDoSection/>
       <FAQSection/>
      </div>
    );
  }