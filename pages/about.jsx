import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ── Data ──────────────────────────────────────────────────────────────────────
const teamMembers = [
  {
    name: "Arjun Sharma",
    role: "Head Barista & Co-founder",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    quote: "Every cup tells a story. We just make sure it's a great one.",
  },
  {
    name: "Priya Nair",
    role: "Head Chef & Co-founder",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
    quote: "Food is love made visible — that's the Bite Cafe promise.",
  },
  {
    name: "Rahul Verma",
    role: "Roastery Manager",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    quote: "The perfect roast is science, art, and patience combined.",
  },
];

const values = [
  {
    emoji: "☕",
    title: "Quality First",
    text: "Every bean is ethically sourced and roasted in-house to unlock its fullest flavour.",
  },
  {
    emoji: "🌱",
    title: "Sustainably Sourced",
    text: "We partner directly with small farms in Colombia, Ethiopia, and Guatemala.",
  },
  {
    emoji: "🤝",
    title: "Community Driven",
    text: "More than a cafe — a gathering place where friendships and ideas are brewed.",
  },
  {
    emoji: "✨",
    title: "Always Fresh",
    text: "Pastries baked at dawn, coffee pulled to order — freshness is non-negotiable.",
  },
  {
    emoji: "🏠",
    title: "Cosy Atmosphere",
    text: "Warm lighting, curated playlists, and comfortable seating — stay as long as you like.",
  },
  {
    emoji: "🏆",
    title: "Award Winning",
    text: "Voted Best Local Cafe at the City Food Awards 2022 and 2023.",
  },
];

const milestones = [
  { year: "2018", title: "We opened our doors", desc: "Bite Cafe started as a tiny 10-table spot in Connaught Place, Delhi." },
  { year: "2019", title: "In-house roastery launched", desc: "We began roasting our own single-origin beans, giving us full control over flavour." },
  { year: "2021", title: "Full food menu added", desc: "Burgers, pizzas, and desserts joined our menu — driven entirely by customer demand." },
  { year: "2022", title: "Best Local Cafe award", desc: "Recognised by the Delhi City Food Awards as the best independent cafe." },
  { year: "2023", title: "Second location opened", desc: "We expanded to Bandra, Mumbai, bringing the same warmth to a new city." },
  { year: "2024", title: "Online ordering live", desc: "Bite Cafe goes digital — order your favourites from anywhere, anytime." },
];

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us — Bite Cafe</title>
        <meta name="description"
              content="Learn the story behind Bite Cafe — our founders, our mission, and what makes every visit special." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <Navbar />

      <main className="bg-cream-100 min-h-screen">

        {/* ════════════════════════════════════════════════════════
            HERO
        ════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden pt-32 pb-20 px-6 md:px-12 lg:px-24
                            bg-cream-100">
          {/* Dot-grid overlay */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
               style={{ backgroundImage: "radial-gradient(circle, #3B2416 1px, transparent 1px)",
                        backgroundSize: "28px 28px" }} />
          {/* Decorative circle */}
          <div className="absolute right-[-80px] top-[-80px] w-80 h-80 rounded-full
                          bg-caramel/15 blur-3xl pointer-events-none" />
          <div className="absolute left-[-60px] bottom-[-60px] w-64 h-64 rounded-full
                          bg-coffee-200/20 blur-3xl pointer-events-none" />

          <div className="relative max-w-7xl mx-auto">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-8">
              <Link href="/"
                    className="font-poppins text-xs font-semibold text-coffee-200
                               hover:text-coffee-500 transition-colors uppercase tracking-widest">
                Home
              </Link>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                   className="w-3 h-3 text-coffee-100">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="font-poppins text-xs font-semibold text-caramel uppercase tracking-widest">
                About
              </span>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left — text */}
              <div>
                <p className="font-poppins text-sm font-semibold tracking-[0.2em] uppercase
                              text-caramel mb-4">
                  Est. 2018 · Delhi, India
                </p>
                <h1 className="font-playfair font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-coffee-500
                               leading-tight mb-6">
                  Our <span className="italic text-gradient">Story</span>
                </h1>
                <p className="font-poppins text-coffee-200 text-lg leading-relaxed mb-8 max-w-lg">
                  Bite Cafe was born from a simple belief: great coffee and honest food
                  should feel personal. Founded by two passionate food lovers, we set out
                  to create a space where every visit feels like a warm welcome from an
                  old friend.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/menu" className="btn-primary">
                    Explore Our Menu
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                         className="w-4 h-4">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </Link>
                  <Link href="/contact"
                        className="inline-flex items-center gap-2 border-2 border-coffee-300
                                   text-coffee-400 font-poppins font-semibold px-8 py-3.5
                                   rounded-full hover:bg-coffee-400 hover:text-cream-100 transition-all duration-300">
                    Contact Us
                  </Link>
                </div>
              </div>

              {/* Right — stats cards */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "7+",    label: "Years of Craft",     emoji: "🗓️" },
                  { value: "50+",   label: "Coffee Blends",      emoji: "☕" },
                  { value: "2,400+",label: "Happy Customers",    emoji: "😊" },
                  { value: "2",     label: "Cafe Locations",     emoji: "📍" },
                ].map(({ value, label, emoji }) => (
                  <div key={label}
                       className="bg-white border border-cream-200 shadow-sm
                                  rounded-2xl p-6 text-center hover:border-caramel/40
                                  hover:shadow-md transition-all duration-200">
                    <span className="text-3xl block mb-2">{emoji}</span>
                    <p className="font-playfair font-bold text-3xl text-coffee-500">{value}</p>
                    <p className="font-poppins text-xs text-coffee-200 font-semibold
                                  uppercase tracking-wide mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════
            CAFÉ INTRODUCTION — image + story
        ════════════════════════════════════════════════════════ */}
        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            {/* Images collage */}
            <div className="relative h-[320px] sm:h-[400px] lg:h-[460px]">
              <div className="absolute top-0 left-0 w-[68%] h-[72%] rounded-3xl overflow-hidden
                              shadow-2xl shadow-coffee-500/15 border-4 border-cream-100">
                <Image
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80"
                  alt="Bite Cafe warm interior"
                  fill className="object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 w-[52%] h-[50%] rounded-3xl overflow-hidden
                              shadow-xl shadow-coffee-500/10 border-4 border-cream-100">
                <Image
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80"
                  alt="Barista making coffee"
                  fill className="object-cover" />
              </div>
              {/* Floating badge */}
              <div className="absolute bottom-[30%] left-0 sm:left-[-20px] glass-card border border-cream-200
                              rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3 z-10">
                <div className="w-10 h-10 bg-coffee-500 rounded-xl flex items-center
                                justify-center shrink-0">
                  <span className="text-lg">🏆</span>
                </div>
                <div>
                  <p className="font-playfair font-bold text-coffee-500 text-sm">Best Local Cafe</p>
                  <p className="font-poppins text-[10px] text-coffee-200 font-semibold uppercase tracking-wide">
                    City Awards 2022
                  </p>
                </div>
              </div>
            </div>

            {/* Text */}
            <div>
              <p className="section-tag mb-3">Who We Are</p>
              <h2 className="section-title mb-6">
                More Than a Cup —
                <br /><span className="text-gradient italic">A Daily Ritual</span>
              </h2>
              <div className="flex flex-col gap-4 mb-8">
                <p className="font-poppins text-coffee-200 text-base leading-relaxed">
                  Bite Cafe was born from a simple belief: great coffee and honest food should
                  feel personal. Founded in 2018 by Arjun Sharma and Priya Nair, we opened our
                  first 10-table cafe in Connaught Place, Delhi — with nothing but a great espresso
                  machine, a wood-fired oven, and an obsession with quality.
                </p>
                <p className="font-poppins text-coffee-200 text-base leading-relaxed">
                  Today, we serve thousands of customers across two locations. But our promise has
                  never changed — every dish is made fresh, every coffee is pulled to order, and
                  every guest is treated like family.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Single-Origin Beans", icon: "🌍" },
                  { label: "In-House Roastery",   icon: "🔥" },
                  { label: "Fresh Baked Daily",   icon: "🥐" },
                  { label: "No Preservatives",    icon: "🌿" },
                ].map(({ label, icon }) => (
                  <div key={label}
                       className="flex items-center gap-3 p-4 bg-cream-100 rounded-xl
                                  border border-cream-200">
                    <span className="text-2xl">{icon}</span>
                    <span className="font-poppins text-sm font-semibold text-coffee-400">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════
            OUR MISSION
        ════════════════════════════════════════════════════════ */}
        <section className="section-padding bg-cream-100 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
               style={{ backgroundImage: "radial-gradient(circle, #3B2416 1px, transparent 1px)",
                        backgroundSize: "28px 28px" }} />
          <div className="max-w-7xl mx-auto relative text-center">
            <p className="section-tag mb-3">Our Mission</p>
            <h2 className="section-title mb-6 max-w-3xl mx-auto">
              Brewing <span className="text-gradient italic">Happiness</span>,
              One Cup at a Time
            </h2>
            <p className="font-poppins text-coffee-200 text-lg leading-relaxed max-w-2xl mx-auto mb-16">
              We believe that a great cafe is about more than the food and drink — it is about
              the feeling you carry with you when you leave. Our mission is to make every guest
              feel seen, nourished, and genuinely welcome.
            </p>

            {/* Mission pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: "🌱", title: "Sustainable Sourcing",
                  text: "Direct trade with small farms. We pay fair prices and visit our growers every year." },
                { icon: "👨‍🍳", title: "Craft Over Convenience",
                  text: "Nothing is pre-made or reheated. Everything is prepared fresh — every single day." },
                { icon: "💛", title: "People First",
                  text: "Our team is our greatest asset. Happy staff means happy guests — it really is that simple." },
              ].map(({ icon, title, text }) => (
                <div key={title}
                     className="bg-white rounded-3xl p-8 border border-cream-200
                                shadow-sm hover:shadow-lg hover:shadow-coffee-500/8
                                hover:-translate-y-1 transition-all duration-300">
                  <div className="w-16 h-16 bg-coffee-500 rounded-2xl flex items-center
                                  justify-center text-3xl mb-6 mx-auto shadow-md
                                  shadow-coffee-500/30">
                    {icon}
                  </div>
                  <h3 className="font-playfair font-bold text-xl text-coffee-500 mb-3">
                    {title}
                  </h3>
                  <p className="font-poppins text-coffee-200 text-sm leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════
            WHY CHOOSE BITE CAFE
        ════════════════════════════════════════════════════════ */}
        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14">
              <p className="section-tag mb-3">Why Choose Us</p>
              <h2 className="section-title">
                The Bite Cafe <span className="text-gradient italic">Difference</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map(({ emoji, title, text }) => (
                <div key={title}
                     className="flex gap-4 p-6 bg-cream-100 rounded-2xl border border-cream-200
                                hover:border-caramel/40 hover:shadow-md transition-all duration-300 group">
                  <div className="w-12 h-12 bg-coffee-500 rounded-xl flex items-center
                                  justify-center text-xl shrink-0 shadow-md
                                  shadow-coffee-500/25 group-hover:scale-105
                                  transition-transform duration-200">
                    {emoji}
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
        </section>

        {/* ════════════════════════════════════════════════════════
            OUR JOURNEY — timeline
        ════════════════════════════════════════════════════════ */}
        <section className="section-padding bg-cream-100">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <p className="section-tag mb-3">Our Journey</p>
              <h2 className="section-title">
                How We <span className="text-gradient italic">Grew</span>
              </h2>
            </div>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5
                              bg-cream-200 -translate-x-1/2" />
              <div className="flex flex-col gap-8">
                {milestones.map(({ year, title, desc }, i) => (
                  <div key={year}
                       className={`relative flex gap-6 md:gap-0 items-start
                                   ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    {/* Content card */}
                    <div className={`flex-1 pl-14 md:pl-0
                                     ${i % 2 === 0
                                       ? "md:pr-12 md:text-right"
                                       : "md:pl-12 md:text-left"}`}>
                      <div className="bg-white rounded-2xl p-6 border border-cream-200
                                      shadow-sm hover:shadow-md transition-shadow duration-200">
                        <span className="font-poppins text-xs font-bold text-caramel
                                         uppercase tracking-widest">{year}</span>
                        <h4 className="font-playfair font-bold text-lg text-coffee-500 mt-1 mb-2">
                          {title}
                        </h4>
                        <p className="font-poppins text-coffee-200 text-sm leading-relaxed">
                          {desc}
                        </p>
                      </div>
                    </div>
                    {/* Timeline dot */}
                    <div className="absolute left-6 md:left-1/2 top-6 w-4 h-4 rounded-full
                                    bg-coffee-500 border-4 border-cream-100 shadow-md
                                    -translate-x-1/2 z-10 shrink-0" />
                    {/* Spacer for the other side */}
                    <div className="hidden md:block flex-1" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════
            TEAM
        ════════════════════════════════════════════════════════ */}
        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14">
              <p className="section-tag mb-3">The People</p>
              <h2 className="section-title">
                Meet Our <span className="text-gradient italic">Team</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {teamMembers.map(({ name, role, image, quote }) => (
                <div key={name}
                     className="bg-cream-100 rounded-3xl overflow-hidden border border-cream-200
                                hover:shadow-xl hover:shadow-coffee-500/10 hover:-translate-y-1
                                transition-all duration-300 group">
                  <div className="relative h-64 overflow-hidden">
                    <Image src={image} alt={name} fill
                           className="object-cover object-top transition-transform
                                      duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-coffee-500/60 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h4 className="font-playfair font-bold text-xl text-coffee-500">{name}</h4>
                    <p className="font-poppins text-xs text-caramel font-semibold
                                  uppercase tracking-widest mt-1 mb-4">{role}</p>
                    <p className="font-poppins text-coffee-200 text-sm leading-relaxed
                                  italic border-l-2 border-caramel pl-4">
                      &ldquo;{quote}&rdquo;
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════
            CTA BANNER
        ════════════════════════════════════════════════════════ */}
        <section className="px-6 md:px-12 lg:px-24 pb-20 max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-coffee-500 px-6 sm:px-10 py-12 sm:py-16
                          text-center shadow-2xl shadow-coffee-500/25">
            <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
                 style={{ backgroundImage: "radial-gradient(circle, #F5EBDD 1.5px, transparent 1.5px)",
                          backgroundSize: "22px 22px" }} />
            <div className="relative">
              <p className="font-poppins text-cream-100/70 text-xs font-semibold
                            tracking-[0.2em] uppercase mb-3">Come Visit Us</p>
              <h3 className="font-playfair font-bold text-3xl md:text-4xl text-cream-100 mb-4">
                We&apos;d Love to See You
              </h3>
              <p className="font-poppins text-cream-100/80 text-base max-w-md mx-auto mb-8">
                Walk in, sit down, and let us take care of the rest. The coffee is always hot.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/menu" className="btn-primary">
                  View Menu
                </Link>
                <Link href="/contact"
                      className="inline-flex items-center gap-2 border-2 border-cream-100/40
                                 text-cream-100 font-poppins font-semibold px-8 py-3.5
                                 rounded-full hover:bg-cream-100/10 transition-all duration-300">
                  Find Us
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
