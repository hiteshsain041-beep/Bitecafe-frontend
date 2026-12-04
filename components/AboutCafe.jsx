import Image from "next/image";

const values = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Quality First",
    text: "Every bean is ethically sourced and roasted in-house to unlock its fullest flavour.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Community Driven",
    text: "We are more than a cafe — a gathering place where friendships and ideas are brewed.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
        <path d="M12 2a10 10 0 110 20A10 10 0 0112 2z" strokeLinecap="round" />
        <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Always Fresh",
    text: "Pastries baked at dawn, coffee pulled to order — freshness is non-negotiable.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="9 22 9 12 15 12 15 22" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Cosy Atmosphere",
    text: "Warm lighting, curated playlists, and comfortable seating — stay as long as you like.",
  },
];

const milestones = [
  { year: "2018", event: "Bite Cafe opens its doors in the heart of the city" },
  { year: "2020", event: "Launched our signature in-house roasting programme" },
  { year: "2022", event: "Expanded to a second location; won Best Local Cafe" },
  { year: "2024", event: "Introduced seasonal single-origin coffee flights" },
];

export default function AboutCafe() {
  return (
    <section id="about" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* ── Top: Image + Story ── */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">

          {/* Left — image collage */}
          <div className="relative h-[380px] sm:h-[460px] lg:h-[580px]">
            {/* Main image */}
            <div className="absolute top-0 left-0 w-[72%] h-[75%] rounded-3xl overflow-hidden
                            shadow-2xl shadow-coffee-400/15 border-4 border-white">
              <Image
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80"
                alt="Bite Cafe interior ambiance"
                fill
                sizes="(max-width: 768px) 54vw, (max-width: 1024px) 42vw, 36vw"
                className="object-cover"
              />
            </div>

            {/* Secondary image */}
            <div className="absolute bottom-0 right-0 w-[55%] h-[52%] rounded-3xl overflow-hidden
                            shadow-xl shadow-coffee-400/10 border-4 border-white">
              <Image
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80"
                alt="Barista crafting coffee"
                fill
                sizes="(max-width: 768px) 36vw, (max-width: 1024px) 29vw, 24vw"
                className="object-cover"
              />
            </div>

            {/* Decorative circle */}
            <div className="absolute top-[18%] right-[18%] w-28 h-28 rounded-full
                            border-4 border-dashed border-coffee-100/60 -z-0" />

            {/* Experience badge */}
            <div className="absolute bottom-[28%] left-0 lg:left-[-24px]
                            glass-card border border-cream-200 rounded-2xl px-5 py-4
                            shadow-xl flex items-center gap-4 z-10">
              <div className="w-12 h-12 bg-gradient-to-br from-coffee-400 to-mocha
                              rounded-xl flex items-center justify-center shrink-0 shadow-md">
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-6 h-6">
                  <path d="M18 8h1a4 4 0 010 8h-1" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6 1v3M10 1v3M14 1v3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <p className="font-playfair font-bold text-coffee-500 text-2xl leading-none">7+</p>
                <p className="font-poppins text-coffee-200 text-xs font-semibold mt-0.5 uppercase tracking-wide">
                  Years of Craft
                </p>
              </div>
            </div>

            {/* Award badge */}
            <div className="absolute top-4 right-0 lg:right-[-16px]
                            glass-card border border-cream-200 rounded-2xl px-4 py-3
                            shadow-lg flex items-center gap-3 z-10">
              <span className="text-2xl">🏆</span>
              <div>
                <p className="font-playfair font-bold text-coffee-500 text-sm leading-tight">
                  Best Local Cafe
                </p>
                <p className="font-poppins text-coffee-200 text-[10px] font-semibold uppercase tracking-wide">
                  City Awards 2022
                </p>
              </div>
            </div>
          </div>

          {/* Right — story text */}
          <div className="flex flex-col gap-7">
            <div>
              <p className="section-tag mb-3">Our Story</p>
              <h2 className="section-title mb-5">
                More Than a Cup —<br />
                <span className="text-gradient italic">A Daily Ritual</span>
              </h2>
              <div className="flex flex-col gap-4">
                <p className="font-poppins text-coffee-200 text-base leading-relaxed">
                  Bite Cafe was born from a simple belief: great coffee should feel personal.
                  Founded in 2018 by two passionate baristas, we set out to create a space
                  where every visit feels like a warm welcome from an old friend.
                </p>
                <p className="font-poppins text-coffee-200 text-base leading-relaxed">
                  We source our beans directly from small farms in Colombia, Ethiopia, and
                  Guatemala — building lasting relationships that ensure exceptional quality
                  from harvest to cup. Our in-house roastery lets us dial in every roast
                  profile with obsessive precision.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="flex flex-col gap-3 pl-4 border-l-2 border-cream-200 mt-2">
              {milestones.map(({ year, event }) => (
                <div key={year} className="relative pl-5">
                  <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full
                                  bg-coffee-400 border-2 border-white shadow-sm" />
                  <span className="font-poppins font-bold text-xs text-mocha tracking-widest uppercase">
                    {year}
                  </span>
                  <p className="font-poppins text-coffee-300 text-sm leading-snug mt-0.5">
                    {event}
                  </p>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-primary w-fit mt-2">
              Visit Us Today
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>

        {/* ── Bottom: Values grid ── */}
        <div className="bg-cream-50 rounded-3xl p-6 sm:p-10 lg:p-14">
          <div className="text-center mb-10">
            <p className="section-tag mb-2">What We Stand For</p>
            <h3 className="font-playfair font-bold text-3xl text-coffee-500">
              Our Core <span className="text-gradient italic">Values</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {values.map(({ icon, title, text }, i) => (
              <div
                key={title}
                className="flex flex-col items-center text-center gap-4 p-6 bg-white
                           rounded-2xl border border-cream-200 hover:-translate-y-1
                           hover:shadow-lg hover:shadow-coffee-400/10
                           transition-all duration-300 cursor-default"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="w-14 h-14 bg-cream-100 rounded-2xl flex items-center
                                justify-center text-coffee-400 shrink-0">
                  {icon}
                </div>
                <div>
                  <h4 className="font-playfair font-bold text-lg text-coffee-500 mb-1">
                    {title}
                  </h4>
                  <p className="font-poppins text-coffee-200 text-sm leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
