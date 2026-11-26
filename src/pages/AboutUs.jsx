
import {
  Trophy,
  Medal,
  ShieldCheck,
  Award,
  Target,
  Heart,
  Sparkles,
  Gem,
  CheckCircle2,
  ArrowRight,
  Star,
  Users,
  Palette,
  Handshake,
} from "lucide-react";

const AboutUs = () => {
  const values = [
    {
      icon: Gem,
      title: "Premium Quality",
      description:
        "We focus on quality materials and fine finishing to create awards worth cherishing.",
    },
    {
      icon: Palette,
      title: "Custom Creations",
      description:
        "Personalized designs that bring your ideas to life and make every achievement unique.",
    },
    {
      icon: ShieldCheck,
      title: "Trust & Reliability",
      description:
        "Building lasting relationships through honest service and dependable products.",
    },
    {
      icon: Heart,
      title: "Customer First",
      description:
        "Your satisfaction matters to us. We strive to make every experience special.",
    },
  ];

  const categories = [
    { icon: Trophy, title: "Trophies", desc: "Celebrate every victory." },
    { icon: Medal, title: "Medals", desc: "Recognize every achievement." },
    { icon: ShieldCheck, title: "Shields", desc: "Honor excellence with pride." },
    { icon: Award, title: "Custom Awards", desc: "Make recognition personal." },
  ];

  return (
    <div className="w-full bg-white text-gray-900 overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative bg-[#111111] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(#d4af5a 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />

        <div className="absolute -top-40 -right-40 w-96 h-96 bg-yellow-600/10 blur-[100px] rounded-full" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-yellow-600/10 blur-[100px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 text-center">

          <div className="inline-flex items-center gap-2 border border-yellow-600/40 bg-yellow-600/10 rounded-full px-5 py-2 mb-8">
            <Sparkles size={15} className="text-yellow-500" />
            <span className="text-yellow-500 text-xs tracking-[0.25em] uppercase">
              The Art of Recognition
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold leading-tight max-w-5xl mx-auto">
            Every Achievement
            <span className="block text-[#D4AF5A] mt-2">
              Deserves to Shine.
            </span>
          </h1>

          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mt-8 leading-relaxed">
            At Jagdish Industries, we believe every achievement tells a story.
            Through thoughtfully crafted trophies, medals, shields, and awards,
            we help turn those special moments into lasting memories.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <a
              href="/"
              className="inline-flex items-center gap-3 bg-[#C9A44C] hover:bg-[#b38b32] text-black px-8 py-4 rounded-sm font-semibold transition-all duration-300"
            >
              Explore Collection
              <ArrowRight size={18} />
            </a>

            <a
              href="/contact"
              className="border border-white/30 hover:border-yellow-500 hover:text-yellow-500 px-8 py-4 rounded-sm transition-all duration-300"
            >
              Get in Touch
            </a>
          </div>

          <div className="mt-20 flex justify-center">
            <div className="w-16 h-16 rounded-full border border-yellow-600/40 flex items-center justify-center bg-yellow-600/10">
              <Trophy size={32} className="text-[#D4AF5A]" />
            </div>
          </div>

        </div>
      </section>

    

      {/* PRODUCT CATEGORIES */}
      <section className="bg-[#F8F7F4] py-20 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <span className="text-[#B68A32] uppercase tracking-[0.3em] text-xs font-bold">
              What We Offer
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mt-4">
              Recognition for Every Occasion
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto mt-5 leading-relaxed">
              Discover a collection designed to celebrate achievements,
              appreciate talent, and make every moment unforgettable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group bg-white p-8 text-center rounded-xl border border-gray-200 hover:border-[#C9A44C] hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#171717] flex items-center justify-center group-hover:bg-[#C9A44C] transition-colors duration-300">
                    <Icon
                      size={29}
                      className="text-[#D4AF5A] group-hover:text-black transition-colors"
                    />
                  </div>

                  <h3 className="font-serif text-xl font-bold mt-6">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm mt-3">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
              {/* OUR STORY */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <div className="relative">
            <div className="absolute -top-5 -left-5 w-28 h-28 border-l-2 border-t-2 border-[#C9A44C]" />

            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <img
                src="/img/team.png"
                alt="Jagdish Industries team"
                className="w-full h-[350px] md:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            <div className="absolute -bottom-5 -right-4 md:-right-6 bg-[#171717] text-white p-5 md:p-7 rounded-lg shadow-xl border border-yellow-600/30">
              <Trophy className="text-[#D4AF5A] mb-2" size={30} />
              <p className="font-serif text-lg">Made to Celebrate</p>
              <p className="text-xs text-gray-400 tracking-widest mt-1">
                EVERY ACHIEVEMENT
              </p>
            </div>
          </div>

          <div className="md:pl-8 mt-8 md:mt-0">
            <span className="text-[#B68A32] uppercase tracking-[0.3em] text-xs font-bold">
              Who We Are
            </span>

            <h2 className="text-3xl md:text-5xl font-serif font-bold mt-5 leading-tight">
              More Than Awards,
              <span className="block text-[#B68A32]">
                We Create Memories.
              </span>
            </h2>

            <div className="w-16 h-1 bg-[#C9A44C] my-7" />

            <p className="text-gray-600 leading-8 text-base">
              Jagdish Industries is dedicated to making recognition
              meaningful. We specialize in trophies, medals, shields,
              and customized awards designed for moments that deserve
              to be remembered.
            </p>

            <p className="text-gray-600 leading-8 mt-5">
              From school competitions and sports tournaments to
              corporate celebrations and special occasions, we believe
              every achievement deserves something special.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "A wide range of trophies and awards",
                "Personalized designs and customization",
                "Attention to detail and finishing",
                "Dedicated customer support",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="text-[#B68A32] shrink-0"
                  />
                  <span className="text-gray-700 text-sm md:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
      {/* MISSION & VISION */}
      <section className="py-20 md:py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-14">
            <span className="text-[#B68A32] uppercase tracking-[0.3em] text-xs font-bold">
              What Drives Us
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mt-4">
              Our Mission & Vision
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-[#171717] text-white p-9 md:p-12 rounded-xl relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 opacity-10">
                <Target size={180} />
              </div>

              <Target size={38} className="text-[#D4AF5A]" />

              <h3 className="text-2xl font-serif font-bold mt-7 mb-4">
                Our Mission
              </h3>

              <p className="text-gray-400 leading-8 relative">
                To create meaningful awards that recognize effort,
                celebrate success, and bring pride to every achievement.
                We aim to deliver quality products and memorable
                experiences to every customer.
              </p>
            </div>

            <div className="bg-[#F8F7F4] p-9 md:p-12 rounded-xl border border-[#E9DFC9] relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 text-[#C9A44C] opacity-10">
                <Star size={180} />
              </div>

              <Sparkles size={38} className="text-[#B68A32]" />

              <h3 className="text-2xl font-serif font-bold mt-7 mb-4">
                Our Vision
              </h3>

              <p className="text-gray-600 leading-8 relative">
                To become a trusted destination for trophies and
                recognition products, where quality craftsmanship,
                creativity, and customer satisfaction come together
                to celebrate excellence.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#111111] py-20 md:py-24 px-6 text-white">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <span className="text-[#D4AF5A] uppercase tracking-[0.3em] text-xs font-bold">
              The Difference
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mt-4">
              Why Choose JK & CO?
            </h2>
            <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
              Because recognition should be as special as the achievement itself.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group p-7 rounded-xl border border-white/10 hover:border-[#C9A44C]/60 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-lg bg-[#C9A44C]/10 flex items-center justify-center group-hover:bg-[#C9A44C] transition-colors">
                    <Icon
                      size={27}
                      className="text-[#D4AF5A] group-hover:text-black transition-colors"
                    />
                  </div>

                  <h3 className="text-xl font-serif font-bold mt-7 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-7">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-24 px-6 bg-[#F8F7F4]">
        <div className="max-w-5xl mx-auto text-center">

          <div className="w-16 h-16 mx-auto rounded-full bg-[#171717] flex items-center justify-center mb-7">
            <Trophy size={30} className="text-[#D4AF5A]" />
          </div>

          <span className="text-[#B68A32] uppercase tracking-[0.3em] text-xs font-bold">
            Let's Celebrate Together
          </span>

          <h2 className="text-3xl md:text-5xl font-serif font-bold mt-5 leading-tight">
            Have an Achievement
            <span className="block text-[#B68A32]">
              Worth Celebrating?
            </span>
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-6 leading-8">
            Whether you need trophies for a tournament, medals for a
            competition, or customized awards for a special occasion,
            we're here to help you find the perfect way to recognize
            excellence.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-3 mt-9 bg-[#171717] text-white px-9 py-4 rounded-sm hover:bg-[#C9A44C] hover:text-black font-semibold transition-all duration-300"
          >
            Contact Our Team
            <ArrowRight size={19} />
          </a>

        </div>
      </section>

    </div>
  );
};

export default AboutUs;
