"use client";

import Image from "next/image";
import ScrollFadeIn from "./animations/scrollFadeIn";
import { useState, useEffect } from "react";

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const images = [
    { src: "/imgs/excavation_gallery1.webp", alt: "Excavation 1" },
    { src: "/imgs/excavation_gallery2.webp", alt: "Excavation 2" },
    { src: "/imgs/excavation_gallery3.webp", alt: "Excavation 3" },
    { src: "/imgs/excavation_gallery4.webp", alt: "Excavation 4" },
    { src: "/imgs/excavation_gallery5.webp", alt: "Excavation 5" },
    { src: "/imgs/excavation_gallery6.webp", alt: "Excavation 6" },
    { src: "/imgs/excavation_gallery7.webp", alt: "Excavation 7" },
    { src: "/imgs/excavation_gallery8.webp", alt: "Excavation 8" },
    { src: "/imgs/excavation_gallery9.webp", alt: "Excavation 9" },
  ];

  const nextSlide = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
      setIsAnimating(false);
    }, 250);
  };

  const prevSlide = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
      setIsAnimating(false);
    }, 250);
  };

  const goToSlide = (index: number) => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setIsAnimating(false);
    }, 250);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        setIsAnimating(false);
      }, 250);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setTouchEnd(e.changedTouches[0].clientX);
    handleSwipe();
  };

  const handleSwipe = () => {
    if (touchStart - touchEnd > 50) {
      // Swiped left - show next slide
      nextSlide();
    } else if (touchEnd - touchStart > 50) {
      // Swiped right - show previous slide
      prevSlide();
    }
  };

  return (
    <section className="w-full bg-[#EAE7DC] py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <ScrollFadeIn direction="up" duration={800}>
          <h2 className="text-3xl font-light text-gray-800 mb-8">Photo Gallery</h2>
        </ScrollFadeIn>

        <ScrollFadeIn direction="left" duration={800} delay={100}>
          <div className="w-full border border-gray-500 mb-8"></div>
        </ScrollFadeIn>

        {/* Slideshow Grid */}
        <div className="relative w-full max-w-4xl mx-auto">
          {/* Main Image */}
          <ScrollFadeIn direction="up" duration={600}>
            <div
              className="relative w-full h-96 overflow-hidden rounded-lg"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <Image
                key={currentIndex}
                src={images[currentIndex].src}
                alt={images[currentIndex].alt}
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className={`object-cover transition-opacity duration-500 ${
                  isAnimating ? "opacity-0" : "opacity-100"
                }`}
                priority
              />
            </div>
          </ScrollFadeIn>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute cursor-pointer left-0 top-1/2 -translate-y-1/2 -translate-x-14 md:-translate-x-20 bg-gray-800 hover:bg-gray-600 text-white rounded-full p-2 md:p-3 transition-colors duration-300"
            aria-label="Previous slide"
          >
            <svg
              className="w-5 h-5 md:w-6 md:h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute cursor-pointer right-0 top-1/2 -translate-y-1/2 translate-x-14 md:translate-x-20 bg-gray-800 hover:bg-gray-600 text-white rounded-full p-2 md:p-3 transition-colors duration-300"
            aria-label="Next slide"
          >
            <svg
              className="w-5 h-5 md:w-6 md:h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-gray-800 w-6" : "bg-gray-400 hover:bg-gray-600"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Image Counter */}
          <div className="text-center mt-4 text-gray-600">
            {currentIndex + 1} / {images.length}
          </div>
        </div>
      </div>
    </section>
  );
}
