import Image from "next/image";

export function InfiniteScroll({
  images,
  speed = 30,
  direction = "left",
}: {
  images: string[];
  speed?: number;
  direction?: "left" | "right";
}) {
  const animationDuration = `${speed}s`;

  return (
    <div className="relative overflow-hidden py-4">
      {/* Gradient overlays for fade effect */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-linear-to-r from-slate-900 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-linear-to-l from-slate-900 to-transparent z-10 pointer-events-none"></div>

      {/* Scrolling content wrapper */}
      <div className="flex">
        <div
          className="flex animate-scroll"
          style={{
            animationDuration: animationDuration,
            animationDirection: direction === "right" ? "reverse" : "normal",
          }}
        >
          {/* First set of images */}
          {images.map((image, index) => (
            <div
              key={`first-${index}`}
              className="shrink-0 mx-8 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform"
            >
              <Image
                src={`/imgs/${image}`}
                alt={`Logo ${index + 1}`}
                width={128}
                height={64}
                className="h-16 w-32 object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}

          {/* Duplicate set for seamless loop */}
          {images.map((image, index) => (
            <div
              key={`second-${index}`}
              className="shrink-0 mx-8 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform"
            >
              <Image
                src={`/imgs/${image}`}
                alt={`Logo ${index + 1}`}
                width={128}
                height={64}
                className="h-16 w-32 object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
