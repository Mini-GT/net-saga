import { useState, useEffect } from "react";
import ScrollFadeIn from "../animations/scrollFadeIn";

export default function ContactDetails() {
  const [currentDay, setCurrentDay] = useState("");

  useEffect(() => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const today = new Date().getDay();
    setCurrentDay(days[today]);
  }, []);

  const officeHours = [
    { day: "Mon", hours: "08:00 am – 07:00 pm" },
    { day: "Tue", hours: "08:00 am – 07:00 pm" },
    { day: "Wed", hours: "08:00 am – 07:00 pm" },
    { day: "Thu", hours: "08:00 am – 07:00 pm" },
    { day: "Fri", hours: "08:00 am – 07:00 pm" },
    { day: "Sat", hours: "08:00 am – 07:00 pm" },
    { day: "Sun", hours: "08:00 am – 07:00 pm" },
  ];

  return (
    <div className="w-full h-full flex items-start justify-center p-8">
      <ScrollFadeIn direction="up" duration={1000}>
        <div className="w-full max-w-2xl">
          <h1 className="font-serif text-3xl font-light mb-6 text-gray-900 transition-colors duration-300">
            Contact Details
          </h1>

          <div className="text-sm space-y-4 mb-8">
            {/* Email */}
            <p className="text-sm text-gray-600 flex items-center group cursor-pointer">
              <svg
                className="w-4 h-4 mr-3 text-gray-400 transition-colors duration-300"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <path
                    d="M4 7.00005L10.2 11.65C11.2667 12.45 12.7333 12.45 13.8 11.65L20 7"
                    stroke="#99a1af"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>{" "}
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                    stroke="#99a1af"
                    strokeWidth="2"
                    strokeLinecap="round"
                  ></rect>{" "}
                </g>
              </svg>
              <span className="group-hover:translate-x-1 transition-transform duration-300 inline-block">
                fro-fre@outlook.com
              </span>
            </p>

            {/* Address */}
            <p className="text-gray-700 flex items-start group">
              <svg
                className="w-4 h-4 mr-3 mt-0.5 text-gray-400 transition-colors duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="group-hover:translate-x-1 transition-transform duration-300 inline-block">
                , 6260 SKODJE
              </span>
            </p>

            {/* Mobile Number */}
            <p className="text-sm text-gray-600 flex items-center group cursor-pointer">
              <svg
                className="w-4 h-4 mr-3 text-gray-400 transition-colors duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span className="group-hover:translate-x-1 transition-transform duration-300 inline-block">
                926 04 072
              </span>
            </p>

            {/* Org Number */}
            <p className="text-sm text-gray-600 flex items-center group cursor-pointer">
              <svg
                className="w-4 h-4 mr-3 text-gray-400 transition-colors duration-300"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <path
                    d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                    stroke="#99a1af"
                    strokeWidth="2"
                  ></path>{" "}
                  <path
                    d="M3.5 11H6C7.10457 11 8 11.8954 8 13V13C8 14.1046 8.89543 15 10 15V15C11.1046 15 12 15.8954 12 17V20.5"
                    stroke="#99a1af"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>{" "}
                  <path
                    d="M8 4V5C8 6.10457 8.89543 7 10 7H10.1459C11.1699 7 12 7.83011 12 8.8541V8.8541C12 9.55638 12.3968 10.1984 13.0249 10.5125L13.1056 10.5528C13.6686 10.8343 14.3314 10.8343 14.8944 10.5528L14.9751 10.5125C15.6032 10.1984 16 9.55638 16 8.8541V8.8541C16 7.83011 16.8301 7 17.8541 7H19.5"
                    stroke="#99a1af"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>{" "}
                  <path
                    d="M16 19.5V17C16 15.8954 16.8954 15 18 15H20"
                    stroke="#99a1af"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>{" "}
                </g>
              </svg>
              <span className="group-hover:translate-x-1 transition-transform duration-300 inline-block">
                Org. no. 912 166 805
              </span>
            </p>
          </div>

          <h2 className="text-sm font-semibold mb-4 text-gray-900 flex items-center">
            <svg
              className="w-4 h-4 mr-2 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Office Hours
          </h2>

          <div className="space-y-2 mb-6 text-xs">
            {officeHours.map((schedule, index) => (
              <ScrollFadeIn key={schedule.day} direction="left" duration={500} delay={index * 100}>
                <div
                  className={`flex p-2 rounded transition-all duration-300 hover:bg-gray-100 hover:translate-x-2 ${
                    currentDay === schedule.day ? "bg-gray-300 scale-105" : ""
                  }`}
                >
                  <span
                    className={`w-12 ${
                      currentDay === schedule.day ? "font-bold text-black" : "text-gray-700"
                    } transition-colors duration-300`}
                  >
                    {schedule.day}
                  </span>
                  <span
                    className={`${
                      currentDay === schedule.day ? "font-bold text-black" : "text-gray-600"
                    } transition-colors duration-300`}
                  >
                    {schedule.hours}
                  </span>
                </div>
              </ScrollFadeIn>
            ))}
          </div>

          <div className="p-2 rounded-lg mb-4 border border-blue-100 hover:border-black transition-all duration-300 hover:shadow-md transform hover:scale-105">
            <p className="text-xs text-gray-700 flex items-center">
              <svg
                className="w-5 h-5 mr-2 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="font-medium">Open daily</span>
              <span className="ml-2">8:00 am - 7:00 pm</span>
            </p>
          </div>

          <p className="text-xs text-gray-600 italic flex items-start hover:text-gray-800 transition-colors duration-300">
            <svg
              className="w-5 h-5 mr-2 mt-0.5 text-gray-400 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Appointments outside office hours available upon request. Just call!
          </p>
        </div>
      </ScrollFadeIn>
    </div>
  );
}
