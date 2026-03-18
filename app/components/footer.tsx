import { Facebook, Instagram, Linkedin } from "lucide-react";
import ScrollFadeIn from "./animations/scrollFadeIn";
import { scrollToSection } from "../utils/scrollToSection";

export default function Footer() {
  return (
    <footer className="bg-[#EAE7DC] py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <ScrollFadeIn direction="up" duration={1000}>
          <div className="mb-5">
            <h2 className="font-serif text-6xl md:text-7xl text-gray-800">
              FREMI V/ FRODE FREMMERLID
            </h2>
          </div>
        </ScrollFadeIn>

        <div className="border-b-2 border-gray-500 mb-6" />

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Left Section - Brand & Buttons */}
          <div className="space-y-8">
            {/* Action Buttons */}
            <div className="flex flex-col gap-4 max-w-md">
              <ScrollFadeIn direction="left" duration={700} delay={200}>
                <button
                  onClick={() => scrollToSection("services")}
                  className="w-full cursor-pointer px-6 py-3 border border-gray-800 text-gray-800 text-left font-light hover:bg-gray-800 hover:text-white transition-colors duration-300 flex items-center justify-between group"
                >
                  <span>SERVICES</span>
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </button>
              </ScrollFadeIn>

              <ScrollFadeIn direction="left" duration={700} delay={400}>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="w-full cursor-pointer px-6 py-3 border border-gray-800 text-gray-800 text-left font-light hover:bg-gray-800 hover:text-white transition-colors duration-300 flex items-center justify-between group"
                >
                  <span>SEND AN ENQUIRY</span>
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </button>
              </ScrollFadeIn>

              <ScrollFadeIn direction="left" duration={700} delay={600}>
                <button
                  onClick={() => scrollToSection("location")}
                  className="w-full cursor-pointer px-6 py-3 border border-gray-800 text-gray-800 text-left font-light hover:bg-gray-800 hover:text-white transition-colors duration-300 flex items-center justify-between group"
                >
                  <span>GET DIRECTIONS</span>
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </button>
              </ScrollFadeIn>
            </div>
          </div>

          {/* Right Section - Contact Info */}
          <ScrollFadeIn direction="right" duration={1000} delay={300}>
            <div className="flex flex-col justify-end text-right space-y-6">
              <div className="space-y-2">
                {/* Address */}
                <div className="text-gray-700">
                  <p className="text-sm"> , 6260 SKODJE </p>
                </div>

                {/* Contact */}
                <div className="space-y-2">
                  <p className="text-sm text-gray-700">
                    Org.{" "}
                    <a href="tel:206-919-6886" className="hover:underline">
                      no. 912 166 805
                    </a>
                  </p>
                  <p className="text-sm text-gray-700">
                    Phone.{" "}
                    <a href="tel:206-919-6886" className="hover:underline">
                      no. 926 04 072
                    </a>
                  </p>
                </div>

                {/* Social Media */}
                <div className="space-y-1">
                  <div className="flex items-center justify-end gap-6">
                    <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
                      <svg fill="currentColor" className="w-5 h-5" viewBox="0 0 32 32">
                        <path d="M13.961 22.279c0.246-0.273 0.601-0.444 0.995-0.444 0.739 0 1.338 0.599 1.338 1.338 0 0.016-0 0.032-0.001 0.048l0-0.002-0.237 6.483c-0.027 0.719-0.616 1.293-1.34 1.293-0.077 0-0.153-0.006-0.226-0.019l0.008 0.001c-1.763-0.303-3.331-0.962-4.69-1.902l0.039 0.025c-0.351-0.245-0.578-0.647-0.578-1.102 0-0.346 0.131-0.661 0.346-0.898l-0.001 0.001 4.345-4.829zM12.853 20.434l-6.301 1.572c-0.097 0.025-0.208 0.039-0.322 0.039-0.687 0-1.253-0.517-1.332-1.183l-0.001-0.006c-0.046-0.389-0.073-0.839-0.073-1.295 0-1.324 0.223-2.597 0.635-3.781l-0.024 0.081c0.183-0.534 0.681-0.911 1.267-0.911 0.214 0 0.417 0.050 0.596 0.14l-0.008-0.004 5.833 2.848c0.45 0.221 0.754 0.677 0.754 1.203 0 0.623-0.427 1.147-1.004 1.294l-0.009 0.002zM13.924 15.223l-6.104-10.574c-0.112-0.191-0.178-0.421-0.178-0.667 0-0.529 0.307-0.987 0.752-1.204l0.008-0.003c1.918-0.938 4.153-1.568 6.511-1.761l0.067-0.004c0.031-0.003 0.067-0.004 0.104-0.004 0.738 0 1.337 0.599 1.337 1.337 0 0.001 0 0.001 0 0.002v-0 12.207c-0 0.739-0.599 1.338-1.338 1.338-0.493 0-0.923-0.266-1.155-0.663l-0.003-0.006zM19.918 20.681l6.176 2.007c0.541 0.18 0.925 0.682 0.925 1.274 0 0.209-0.048 0.407-0.134 0.584l0.003-0.008c-0.758 1.569-1.799 2.889-3.068 3.945l-0.019 0.015c-0.23 0.19-0.527 0.306-0.852 0.306-0.477 0-0.896-0.249-1.134-0.625l-0.003-0.006-3.449-5.51c-0.128-0.201-0.203-0.446-0.203-0.709 0-0.738 0.598-1.336 1.336-1.336 0.147 0 0.289 0.024 0.421 0.068l-0.009-0.003zM26.197 16.742l-6.242 1.791c-0.11 0.033-0.237 0.052-0.368 0.052-0.737 0-1.335-0.598-1.335-1.335 0-0.282 0.087-0.543 0.236-0.758l-0.003 0.004 3.63-5.383c0.244-0.358 0.65-0.59 1.111-0.59 0.339 0 0.649 0.126 0.885 0.334l-0.001-0.001c1.25 1.104 2.25 2.459 2.925 3.99l0.029 0.073c0.070 0.158 0.111 0.342 0.111 0.535 0 0.608-0.405 1.121-0.959 1.286l-0.009 0.002z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollFadeIn>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-300 mb-6"></div>

        {/* Bottom Footer */}
        <ScrollFadeIn direction="up" duration={700} delay={500}>
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 gap-4">
            <div className="flex items-center gap-4">
              <span>© 2026 FREMI V/ FRODE FREMMERLID - ALL RIGHTS RESERVED</span>
              <span>|</span>
              <a href="#" className="hover:text-gray-800 transition-colors">
                Privacy Policy
              </a>
              <span>|</span>
              <a href="#" className="hover:text-gray-800 transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </ScrollFadeIn>
      </div>
    </footer>
  );
}
