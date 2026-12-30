"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  title: string;
  description: string;
  backgroundImage: string;
  titlePosition: "left" | "center";
}

const slides: CarouselSlide[] = [
  {
    title: "Skill Assessment",
    description: "Evaluate your knowledge with our comprehensive skill tests",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
    titlePosition: "left",
  },
  {
    title: "Quiz Excellence",
    description: "Interactive quizzes designed by industry experts",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
    titlePosition: "left",
  },
  {
    title: "Learning Journey",
    description: "Continuous improvement through personalized feedback",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
    titlePosition: "left",
  },
  {
    title: "Hiring Simplified",
    description: "Connect verified skills with the right opportunities",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
    titlePosition: "center",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, []);

  const showSlide = (direction: -1 | 1) => {
    setCurrentSlide((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <section aria-label="SkillKwiz highlights" aria-roledescription="carousel" className="relative w-full overflow-hidden bg-white">
      <div className="relative mx-auto h-[100svh] min-h-[600px] max-h-[920px] w-full">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            aria-hidden={index !== currentSlide}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === currentSlide ? "z-10 opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <div
              className={`absolute inset-x-0 top-[130px] z-10 px-4 sm:top-[145px] sm:px-5 ${
                slide.titlePosition === "center" ? "text-center" : "text-left"
              }`}
            >
              <h1 className="bg-gradient-to-r from-[#3268d7] via-[#7f8a83] to-[#efbd22] bg-clip-text text-3xl font-bold text-transparent sm:text-4xl md:text-5xl">
                {slide.title}
              </h1>
              <p
                className={`mt-2 max-w-xl text-sm text-slate-600 sm:text-base ${
                  slide.titlePosition === "center" ? "mx-auto" : "ml-0"
                }`}
              >
                {slide.description}
              </p>
            </div>

            <div className="absolute inset-x-0 bottom-0 top-[155px] sm:top-[170px]">
              <Image
                src={slide.backgroundImage}
                alt={`${slide.title} banner artwork`}
                fill
                sizes="100vw"
                priority={index === 0}
                className="object-cover object-center"
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => showSlide(-1)}
          aria-label="Previous banner"
          className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#00418d] shadow-md transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d] sm:left-4"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={() => showSlide(1)}
          aria-label="Next banner"
          className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#00418d] shadow-md transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d] sm:right-4"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        <div className="absolute bottom-3 left-0 right-0 z-20 flex justify-center gap-2 sm:bottom-5">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Show ${slide.title} banner`}
              aria-current={index === currentSlide ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all ${index === currentSlide ? "w-7 bg-[#f73e5d]" : "w-2.5 bg-[#335f92]/40 hover:bg-[#335f92]/70"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
