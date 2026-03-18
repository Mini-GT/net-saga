import { ChangeEvent, useState } from "react";
import ScrollFadeIn from "../animations/scrollFadeIn";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: "", email: "", message: "" });
      }, 3000);
    }
  };

  return (
    <div className="w-full h-full flex items-start justify-center p-8">
      <ScrollFadeIn direction="up" duration={1000}>
        <div className="">
          <h1 className="font-serif text-3xl font-light mb-8 text-gray-900">
            Send Message
          </h1>

          <div className="space-y-4">
            <ScrollFadeIn direction="left" duration={700} delay={200}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm text-gray-700 mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full text-black border-0 border-b border-gray-300 focus:border-gray-500 focus:ring-0 outline-none transition-colors"
                />
              </div>
            </ScrollFadeIn>

            <ScrollFadeIn direction="left" duration={700} delay={400}>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm text-gray-700 mb-2"
                >
                  Email*
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full text-black border-0 border-b border-gray-300 focus:border-gray-500 focus:ring-0 outline-none transition-colors"
                />
              </div>
            </ScrollFadeIn>

            <ScrollFadeIn direction="left" duration={700} delay={600}>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-gray-700 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full border-0 border-b text-black border-gray-300 focus:border-gray-500 focus:ring-0 outline-none transition-colors"
                ></textarea>
              </div>
            </ScrollFadeIn>

            <ScrollFadeIn direction="up" duration={700} delay={800}>
              <div className="flex justify-center pt-4">
                <button
                  onClick={handleSubmit}
                  className="px-12 py-3 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium rounded-full transition-colors uppercase tracking-wider text-sm cursor-pointer"
                >
                  Send
                </button>
              </div>
            </ScrollFadeIn>

            <ScrollFadeIn direction="none" duration={700} delay={1000}>
              <p className="text-xs text-gray-500 text-center pt-4">
                This site is protected by reCAPTCHA and the Google{" "}
                <span className="underline cursor-pointer hover:text-gray-700">
                  Privacy Policy
                </span>{" "}
                and{" "}
                <span className="underline cursor-pointer hover:text-gray-700">
                  Terms of Service
                </span>{" "}
                apply.
              </p>
            </ScrollFadeIn>
          </div>

          {submitted && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-center">
              Message sent successfully!
            </div>
          )}
        </div>
      </ScrollFadeIn>
    </div>
  );
}
