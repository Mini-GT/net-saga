import Image from "next/image";

export default function GlassCard({ img }: { img: string }) {
  return (
    <div className="flex justify-center w-full px-2">
      {/* Glassmorphism Card */}
      <div className="relative w-32 h-22 rounded-2xl overflow-hidden">
        {/* Glass effect background */}
        <div className="absolute inset-0 bg-white/10 backdrop-blur-md border border-white/20"></div>

        {/* Card content */}
        <div className="relative w-full h-full flex items-center justify-center p-4">
          <Image
            src={`/imgs/${img}`}
            width={64}
            height={64}
            alt="Ridge Realty Group"
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}
