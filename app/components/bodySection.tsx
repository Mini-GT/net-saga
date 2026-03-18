import Image from "next/image";
import ScrollFadeIn from "./animations/scrollFadeIn";

export default function BodySection() {
  const rooms = [
    {
      name: "Digging",
      description:
        "Nervous about your property adventure? Don’t be. Whether you're getting ready to buy or sell your residence, looking at investment properties, or just curious about the markets, our team ensures you get the best experience possible!",
      image: "/imgs/digging.webp",
    },
    {
      name: "Drainage",
      description:
        "Good drainage around the house prevents moisture and condensation damage to the foundation. If you only insulate the inside, the risk of moisture is greater. We'll do the job for you!",
      image: "/imgs/drainage.webp",
    },
    {
      name: "Site Excavation",
      description:
        "We dig the plots for you! A good result requires good groundwork. We always carry out groundwork according to Norwegian Standards and we have extensive experience in the field!",
      image: "/imgs/site_excavation.webp",
    },
    {
      name: "Mass transportation",
      description:
        "We ensure that excess material after excavation is removed. We also provide soil, stone and gravel if needed. Contact us for prices.",
      image: "/imgs/mass_transportation.webp",
    },
  ];

  return (
    <section className="flex flex-col items-center w-full bg-[#EAE7DC] py-12 md:py-16 px-4 sm:px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto mb-4 md:mb-16">
        <ScrollFadeIn direction="up" duration={800}>
          <h2 className="font-serif text-center text-3xl sm:text-4xl font-bold pb-12 md:pb-16 text-gray-800">
            Welcome to Fremi!
          </h2>
        </ScrollFadeIn>

        <ScrollFadeIn direction="up" duration={800} delay={200}>
          <div className="space-y-6 leading-relaxed">
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl leading-relaxed text-gray-800">
              Fremi performs excavation and construction services within the private and commercial
              market in Møre og Romsdal and the surrounding area. Just contact us regarding work
              areas, we are very flexible, and we tailor solutions that are adapted to our
              customers.
            </p>

            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl leading-relaxed text-gray-800">
              All work is carried out professionally and to a very high standard. Materials used are
              of high quality from well-known suppliers. Our strength is trust and focus on the best
              solutions and always top quality.
            </p>

            {/* <p className="font-serif font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl leading-relaxed text-gray-800">
              Contact us for a pleasant and non-binding chat!
            </p> */}
          </div>
        </ScrollFadeIn>
      </div>

      <div className="w-full max-w-7xl border border-gray-500 mb-4 md:mb-6"></div>
      <ScrollFadeIn direction="up" duration={1000}>
        <h1 className="font-serif text-center text-3xl sm:text-4xl font-bold pb-12 md:pb-16 text-gray-800">
          Proven Excavation & Construction Results
        </h1>
      </ScrollFadeIn>

      <div className="max-w-7xl mx-auto">
        {/* About Us Section */}
        <div>
          <ScrollFadeIn direction="up" duration={1000}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
              {/* Left */}
              <div className="space-y-4 md:space-y-6">
                <div className="space-y-6 md:space-y-8">
                  <h1 className="font-serif text-2xl sm:text-3xl font-bold text-gray-800">
                    Let professionals do the job
                  </h1>

                  <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl leading-relaxed text-gray-800">
                    To ensure the job is done correctly, and to avoid surprises, it is always best
                    to let professionals do the job.
                  </h2>
                </div>

                <div className="relative h-56 sm:h-64 md:h-80 w-full">
                  <Image
                    src="/imgs/service_result1.webp"
                    alt="Hotel Exterior"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover rounded-md"
                  />
                </div>
              </div>

              {/* Right */}
              <div className="relative h-64 sm:h-80 md:h-full min-h-80 md:min-h-128">
                <Image
                  src="/imgs/excavation1.webp"
                  alt="Hotel Interior"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover rounded-md"
                />
              </div>
            </div>
          </ScrollFadeIn>
        </div>

        <div>
          <ScrollFadeIn direction="up" duration={1000} delay={200}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 md:mb-8 pt-10 md:pt-15">
              {/* Left */}
              <div className="relative h-64 sm:h-80 md:h-full min-h-80 md:min-h-128">
                <Image
                  src="/imgs/customer1.webp"
                  alt="Hotel Interior"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover rounded-md"
                />
              </div>

              {/* Right */}

              <div className="space-y-4 md:space-y-6">
                <div className="space-y-6 md:space-y-8">
                  <h1 className="font-serif text-2xl sm:text-3xl font-bold text-gray-800">
                    At the agreed time and price
                  </h1>

                  <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl leading-relaxed text-gray-800">
                    We keep our promises and keep you, the customer, updated at all times.
                  </h2>
                </div>

                <div className="relative h-56 sm:h-64 md:h-80 w-full">
                  <Image
                    src="/imgs/customer2.webp"
                    alt="Hotel Exterior"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover rounded-md"
                  />
                </div>
              </div>
            </div>
          </ScrollFadeIn>
        </div>

        <div>
          <ScrollFadeIn direction="up" duration={1000} delay={200}>
            <div className="mb-6 md:mb-8 pt-10 md:pt-15">
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-gray-800">
                Flexible player
              </h1>

              <p className="text-xl sm:text-2xl md:text-3xl text-gray-700 leading-relaxed mt-4">
                We map the customer's needs and then adapt a solution that both partners are
                satisfied with.
              </p>
            </div>
          </ScrollFadeIn>

          <ScrollFadeIn direction="up" duration={1000} delay={100}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
              <div className="relative h-56 sm:h-64 md:h-80">
                <Image
                  src="/imgs/updated1.webp"
                  alt="Hotel Detail"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover rounded-md"
                />
              </div>

              <div className="relative h-56 sm:h-64 md:h-80">
                <Image
                  src="/imgs/updated2.webp"
                  alt="Hotel Detail"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover rounded-md"
                />
              </div>
            </div>
          </ScrollFadeIn>
        </div>

        {/* Our Services */}

        <ScrollFadeIn direction="up" duration={1000}>
          <div id="services" className="mt-16 md:mt-20">
            <h3 className="text-2xl sm:text-3xl font-light text-gray-800 mb-4 md:mb-6">
              Our Services
            </h3>

            <div className="w-full border border-gray-500 mb-4 md:mb-6"></div>

            {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8"> */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {rooms.map((room, index) => (
                <div key={index} className="group cursor-pointer">
                  <div className="relative h-56 sm:h-64 mb-4 rounded-md overflow-hidden">
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <h4 className="font-serif text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                    {room.name}
                  </h4>

                  <p className="text-base sm:text-lg text-gray-600 font-light leading-relaxed">
                    {room.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollFadeIn>

        {/* Final Quote */}
        <ScrollFadeIn direction="up" duration={1000} delay={500}>
          <div className="flex justify-center w-full">
            <h1 className="max-w-5xl font-serif font-bold text-xl sm:text-2xl md:text-3xl text-gray-700 pt-16 md:pt-20 text-center">
              "Work with experienced professionals who understand every detail of excavation and
              construction. From site analysis and planning to execution, we bring the right
              expertise, equipment, and trusted partners to deliver the best results—efficiently and
              reliably."
            </h1>
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
