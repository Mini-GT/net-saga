"use client";

import Image from "next/image";
import Navbar from "./components/navbar/navbar";
import ContactForm from "./components/contact/contactForm";
import ContactDetails from "./components/contact/contactDetails";
import FadeIn from "./components/animations/fadeIn";
import BodySection from "./components/bodySection";
import Gallery from "./components/gallery";
import Footer from "./components/footer";
import ScrollFadeIn from "./components/animations/scrollFadeIn";
import { MapIframe } from "./components/mapIframe";
import GlassCard from "./components/glassCard";
import Marquee from "react-fast-marquee";
import { scrollToSection } from "./utils/scrollToSection";
import SlideMenu from "./components/slideMenu";
import { useState, useEffect } from "react";

export default function HomePage() {
  const [showParagraph1, setShowParagraph1] = useState(true);
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowParagraph1((prev) => !prev);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <div className="overflow-x-hidden">
      <header className="h-full">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/imgs/machine_bkg.jpg"
            alt="Background"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-70"
          />
        </div>
        <SlideMenu />
        {/* Content Container */}
        <div className="flex flex-col h-screen justify-between ">
          {/* Navbar */}
          <FadeIn direction="down" duration={1000}>
            <Navbar />
          </FadeIn>

          <div className="relative flex items-center justify-center w-full h-full z-10">
            {/* Main Content Grid */}
            <div className="flex justify-center w-full px-4 md:px-8 lg:px-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl w-full">
                {/* Left Side */}
                <nav className="text-nowrap hidden lg:flex flex-col items-start justify-center gap-2 sm:gap-3 md:gap-4 order-2 lg:order-1">
                  <ScrollFadeIn direction="left" duration={700} delay={500}>
                    <button
                      onClick={() => scrollToSection("about")}
                      className="cursor-pointer text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif hover:opacity-80 transition-opacity"
                    >
                      About Us
                    </button>
                  </ScrollFadeIn>
                  <ScrollFadeIn direction="left" duration={700} delay={500}>
                    <button
                      onClick={() => scrollToSection("services")}
                      className="cursor-pointer text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif hover:opacity-80 transition-opacity"
                    >
                      Services
                    </button>
                  </ScrollFadeIn>
                  <ScrollFadeIn direction="left" duration={700} delay={700}>
                    <button
                      onClick={() => scrollToSection("location")}
                      className="cursor-pointer text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif hover:opacity-80 transition-opacity"
                    >
                      Location
                    </button>
                  </ScrollFadeIn>
                  <ScrollFadeIn direction="left" duration={700} delay={900}>
                    <button
                      onClick={() => scrollToSection("gallery")}
                      className="cursor-pointer text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif hover:opacity-80 transition-opacity"
                    >
                      Gallery
                    </button>
                  </ScrollFadeIn>
                  <ScrollFadeIn direction="left" duration={700} delay={1100}>
                    <button
                      onClick={() => scrollToSection("contact")}
                      className="cursor-pointer text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif hover:opacity-80 transition-opacity"
                    >
                      Contact
                    </button>
                  </ScrollFadeIn>
                </nav>

                {/* Right Side */}
                <div className="flex font-serif flex-col justify-center gap-5 h-full text-center order-1 lg:order-2">
                  {/* Rotating paragraphs */}
                  <ScrollFadeIn direction="up" duration={800} delay={300}>
                    <div className="relative min-h-32">
                      {/* Paragraph 1 */}
                      <div
                        className={`absolute inset-0 transition-opacity duration-500 ${
                          showParagraph1 ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl">
                          Reliable and safe machinery contractor!
                        </h1>
                        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mt-4">
                          WE ENJOY GREAT TRUST AMONG OUR CUSTOMERS AND CAN PROVIDE GOOD REFERENCES
                          FROM PREVIOUS WORK
                        </p>
                      </div>

                      {/* Paragraph 2 */}
                      <div
                        className={`absolute inset-0 transition-opacity duration-500 ${
                          !showParagraph1 ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl">
                          WE SHOULD BE YOUR NATURAL CHOICE TO MEET THE DEMAND FOR A MACHINERY
                          CONTRACTOR
                        </p>
                      </div>
                    </div>
                  </ScrollFadeIn>
                </div>
              </div>
            </div>
          </div>

          <ScrollFadeIn direction="up" duration={1000}>
            <Marquee speed={20} autoFill className="bottom-1">
              <GlassCard img="award1.webp" />
              <GlassCard img="award2.webp" />
              <GlassCard img="award3.webp" />
              <GlassCard img="award4.webp" />
            </Marquee>
          </ScrollFadeIn>
        </div>
      </header>

      <main className="flex flex-col items-center w-full justify-center min-h-screen bg-[#EAE7DC]">
        {/* Welcome Section */}

        {/* About Section */}
        <section id="about" className="w-full scroll-mt-10">
          <BodySection />
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="w-full scroll-mt-10">
          <Gallery />
        </section>

        <div className="w-full max-w-7xl border border-gray-500 mb-4 md:mb-6"></div>
        {/* Contact Section */}
        <section id="contact" className="w-full scroll-mt-10">
          <div className="text-center w-full">
            <ScrollFadeIn direction="up" duration={1000}>
              <h1 className="font-serif text-4xl font-light mt-6 text-gray-900 transition-colors duration-300">
                Call or Visit
              </h1>
            </ScrollFadeIn>
          </div>
          <div className="w-full flex justify-center">
            <div className="flex flex-col sm:flex-row max-w-7xl">
              <ContactForm />
              <ContactDetails />
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section id="location" className="flex justify-center w-full scroll-mt-10">
          <MapIframe />
        </section>
      </main>

      <Footer />
      <button
        onClick={scrollToTop}
        className={`fixed cursor-pointer bottom-6 right-6 z-50 bg-black text-white px-4 py-3 rounded-full shadow-lg hover:bg-gray-800 transition-all duration-300 ${
          showScrollToTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        ↑
      </button>
    </div>
  );
}
