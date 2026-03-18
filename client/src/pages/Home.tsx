/**
 * Lasi Yritys — Home Page
 * Design: Crystal Precision — High-Contrast Modernism with Glass Metaphors
 * Colors: near-black primary | electric sky-blue accent | warm amber CTAs
 * Fonts: Space Grotesk (headings) + Inter (body)
 */

import { useEffect, useRef, useState } from "react";
import {
  Phone, Mail, MapPin, Menu, X, Star, ChevronDown,
  CheckCircle, Clock, Award, Users, ArrowRight, Shield,
  Layers, Home as HomeIcon, Building2, Sparkles, Wrench
} from "lucide-react";

/* ============================================================
   IMAGE CONSTANTS
   ============================================================ */
const IMAGES = {
  hero: "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/RJvXkLBpQ3piUypsiAFAZi/hero-glass-workshop-U5Tz6fWwLt9EyR4ycuJo4V.webp",
  terrace: "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/RJvXkLBpQ3piUypsiAFAZi/terrace-glazing-Vceo8HvmMHVKKM697fazJs.webp",
  window: "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/RJvXkLBpQ3piUypsiAFAZi/window-glass-repair-7RDK5gjShLYk4prvZopFVG.webp",
  mirror: "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/RJvXkLBpQ3piUypsiAFAZi/mirror-glass-interior-UDJ74tu3qtms32F28w6HbF.webp",
  balcony: "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/RJvXkLBpQ3piUypsiAFAZi/glass-balcony-B6sFZ49mYmfTDJtDS2XaUz.webp",
};

/* ============================================================
   SCROLL ANIMATION HOOK
   ============================================================ */
function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); obs.unobserve(el); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function AnimSection({ children, className = "", delay = "" }: { children: React.ReactNode; className?: string; delay?: string }) {
  const ref = useScrollAnimation();
  return <div ref={ref} className={`fade-up ${delay} ${className}`}>{children}</div>;
}

/* ============================================================
   NAVBAR
   ============================================================ */
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    } else {
      document.body.style.position = "";
      document.body.style.width = "";
    }
    return () => { document.body.style.position = ""; document.body.style.width = ""; };
  }, [mobileOpen]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const offset = window.innerWidth >= 640 ? 80 : 64;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
    setMobileOpen(false);
  };

  const navItems = [
    { label: "Palvelut", id: "palvelut" },
    { label: "Yritys", id: "yritys" },
    { label: "Arvostelut", id: "arvostelut" },
    { label: "UKK", id: "ukk" },
    { label: "Yhteystiedot", id: "yhteystiedot" },
  ];

  const isTransparent = !scrolled && !mobileOpen;

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] flex justify-center w-full px-0 sm:px-4 py-0 sm:py-3 transition-all duration-300 isolate" style={{ pointerEvents: "none" }}>
      <header
        className={`w-full pointer-events-auto transition-all duration-500 ${
          isTransparent
            ? "bg-transparent"
            : scrolled
              ? "sm:max-w-6xl sm:rounded-2xl glass-nav"
              : "bg-white border-b border-gray-100 shadow-sm"
        }`}
      >
        <div className="container flex items-center justify-between" style={{ height: "68px" }}>
          {/* Logo */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2.5 group" style={{ pointerEvents: "auto" }}>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "oklch(0.58 0.18 230)" }}>
              <Layers size={18} className="text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className={`font-bold text-base leading-none transition-colors ${isTransparent ? "text-white" : "text-gray-900"}`} style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Lasi Yritys
              </span>
              <span className={`text-xs transition-colors ${isTransparent ? "text-white/70" : "text-gray-500"}`}>
                Vasaratie 4, Kaupunki
              </span>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10 ${
                  isTransparent ? "text-white hover:bg-white/15" : "text-gray-700 hover:bg-gray-100"
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* CTA */}
            <button
              onClick={() => scrollTo("yhteystiedot")}
              className="hidden sm:flex btn-amber items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold"
              style={{ pointerEvents: "auto" }}
            >
              Pyydä tarjous
              <ArrowRight size={14} />
            </button>

            {/* Hamburger */}
            <button
              className="lg:hidden flex items-center justify-center rounded-lg"
              style={{
                width: "44px", height: "44px",
                position: "relative", zIndex: 101,
                pointerEvents: "auto",
                touchAction: "manipulation",
                WebkitTapHighlightColor: "transparent",
                color: isTransparent ? "white" : "#111827",
              }}
              onClick={(e) => { e.stopPropagation(); setMobileOpen(p => !p); }}
              type="button"
              aria-label="Valikko"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className="lg:hidden"
          style={{
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: "white",
            overflowY: "auto", zIndex: 98, paddingTop: "68px",
            transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
            transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
            WebkitOverflowScrolling: "touch",
            pointerEvents: mobileOpen ? "auto" : "none",
          }}
          aria-hidden={!mobileOpen}
        >
          <div className="p-6 flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-left px-4 py-3.5 rounded-xl text-base font-semibold text-gray-800 hover:bg-gray-50 transition-colors"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-3">
              <a href="tel:+358405662068" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 text-gray-700 font-medium">
                <Phone size={18} style={{ color: "oklch(0.58 0.18 230)" }} />
                040 566 2068
              </a>
              <a href="mailto:kaupunkininfo@esimerkkigmail.com" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 text-gray-700 font-medium text-sm">
                <Mail size={18} style={{ color: "oklch(0.58 0.18 230)" }} />
                kaupunkininfo@esimerkkigmail.com
              </a>
              <button
                onClick={() => scrollTo("yhteystiedot")}
                className="btn-amber flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-base font-bold mt-2"
              >
                Pyydä tarjous <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

/* ============================================================
   HERO SECTION
   ============================================================ */
function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const hero = heroRef.current;
      const img = imgRef.current;
      const overlay = overlayRef.current;
      if (!hero || !img) return;
      const progress = Math.min(window.scrollY / hero.offsetHeight, 1);
      img.style.transform = `scale(${1 + progress * 0.06}) translateY(${progress * -3}%)`;
      if (overlay) overlay.style.opacity = String(progress * 0.6);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById("yhteystiedot");
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      className="hero relative flex items-center -mt-[68px]"
      style={{ minHeight: "clamp(640px, 92vh, 820px)" }}
    >
      {/* Background image */}
      <div
        ref={imgRef}
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${IMAGES.hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: 0,
          willChange: "transform",
        }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(5,10,30,0.72) 0%, rgba(5,10,30,0.35) 60%, transparent 100%)", zIndex: 2 }} />
      <div className="absolute inset-0 md:hidden" style={{ background: "linear-gradient(to top, rgba(5,10,30,0.65) 0%, transparent 55%)", zIndex: 2 }} />
      <div ref={overlayRef} className="absolute inset-0 pointer-events-none" style={{ backgroundColor: "rgba(5,10,30,1)", opacity: 0, zIndex: 3 }} />

      {/* Content */}
      <div className="relative w-full" style={{ zIndex: 5 }}>
        <div className="container pt-[80px] pb-12 md:pb-20">
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-xs font-semibold tracking-wide uppercase" style={{ background: "oklch(0.58 0.18 230 / 0.25)", border: "1px solid oklch(0.58 0.18 230 / 0.5)", color: "oklch(0.85 0.12 220)" }}>
              <Star size={12} className="star-filled" />
              4.5 tähteä Google-arvostelut · 11 arvostelua
            </div>

            <h1 className="text-white font-black leading-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2.2rem, 5vw, 3.8rem)", letterSpacing: "-0.02em" }}>
              Lasipalvelu<br />
              <span style={{ color: "oklch(0.78 0.16 220)" }}>alueella</span> —<br />
              yli 34 vuotta
            </h1>

            <p className="text-white/80 text-base md:text-lg mb-8 leading-relaxed max-w-lg" style={{ fontFamily: "'Inter', sans-serif" }}>
              Ikkunalasit, terassilasitukset, parvekelasitukset ja peilit. Paikallinen asiantuntija alueella ja koko Pohjois-Savossa vuodesta 1991.
            </p>

            {/* Micro-trust bullets */}
            <div className="flex flex-wrap gap-3 mb-8">
              {["✓ Nopea palvelu", "✓ Paikallinen yrittäjä", "✓ Maksuton arvio"].map((b) => (
                <span key={b} className="text-sm font-medium text-white/90" style={{ fontFamily: "'Inter', sans-serif" }}>{b}</span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={scrollToContact}
                className="btn-amber flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-bold"
              >
                Pyydä maksuton arvio
                <ArrowRight size={18} />
              </button>
              <a
                href="tel:+358405662068"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-white transition-all hover:bg-white/15"
                style={{ border: "1.5px solid rgba(255,255,255,0.4)", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <Phone size={18} />
                040 566 2068
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50" style={{ zIndex: 5 }}>
        <ChevronDown size={20} className="animate-bounce" />
      </div>
    </section>
  );
}

/* ============================================================
   TRUST BAR
   ============================================================ */
function TrustBar() {
  const items = [
    { icon: <Award size={18} />, text: "Perustettu 1991" },
    { icon: <Star size={18} className="star-filled" />, text: "4.5 ★ Google" },
    { icon: <Users size={18} />, text: "Satoja tyytyväisiä asiakkaita" },
    { icon: <MapPin size={18} />, text: "Kaupunki & Pohjois-Savo" },
    { icon: <Clock size={18} />, text: "Nopea toimitusaika" },
    { icon: <Shield size={18} />, text: "Ammattitaitoinen työ" },
  ];
  return (
    <div className="py-4 border-b border-gray-100" style={{ background: "oklch(0.96 0.01 220)" }}>
      <div className="container">
        <div className="flex items-center gap-6 overflow-x-auto pb-1 scrollbar-hide">
          {items.map((item, i) => (
            <div key={i} className="trust-bar-item text-sm font-medium text-gray-600 flex-shrink-0">
              <span style={{ color: "oklch(0.58 0.18 230)" }}>{item.icon}</span>
              {item.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   SERVICES SECTION
   ============================================================ */
const SERVICES = [
  {
    icon: <HomeIcon size={24} />,
    title: "Ikkunalasit",
    short: "Rikkonainen ikkuna? Vaihto nopeasti.",
    description: "Vaihdamme rikkonaiset ikkunalasit kaikkiin ikkunatyyppeihin — yksittäislasit, eristyslasit ja kaksoisikkunat. Mittaamme paikan päällä ja toimitus käy nopeasti.",
    highlights: ["Eristyslasit", "Yksittäislasit", "Kaksoisikkunat", "Kaikki koot"],
    img: IMAGES.window,
  },
  {
    icon: <Building2 size={24} />,
    title: "Terassilasitukset",
    short: "Pidennä kesää lasitetulla terassilla.",
    description: "Terassilasitus muuttaa ulkotilan viihtyisäksi oleskelualueeksi ympäri vuoden. Suunnittelemme ja asennamme liukuvat lasijärjestelmät mittojen mukaan.",
    highlights: ["Liukuvat lasit", "Lasikatto", "Alumiinirunko", "Mittatilaus"],
    img: IMAGES.terrace,
  },
  {
    icon: <Layers size={24} />,
    title: "Parvekelasitukset",
    short: "Suojaa parveke sääolosuhteilta.",
    description: "Parvekelasitus suojaa parveketta tuulelta, sateelta ja kylmältä. Laadukkaat lasijärjestelmät lisäävät asunnon arvoa ja mukavuutta.",
    highlights: ["Liukuvat paneeelit", "Kaikki parveketyypit", "Taloyhtiöt", "Yksityiset"],
    img: IMAGES.balcony,
  },
  {
    icon: <Sparkles size={24} />,
    title: "Peilit & Sisälasit",
    short: "Tilausmittaiset peilit ja sisälasit.",
    description: "Valmistamme ja asennamme tilausmittaiset peilit kylpyhuoneisiin, makuuhuoneisiin ja liiketiloihin. Myös sisälasiseinät ja -ovet.",
    highlights: ["Tilausmittaiset peilit", "Kylpyhuonepeilit", "Sisälasiseinät", "Liiketilat"],
    img: IMAGES.mirror,
  },
  {
    icon: <Wrench size={24} />,
    title: "Lasikauppa & Korjaukset",
    short: "Lasikauppa ja kaikki lasityöt.",
    description: "Myymme laseja suoraan myymälästämme Vasaratielta. Leikkaamme lasit mittojen mukaan. Korjauspalvelut nopeasti — tule käymään tai soita.",
    highlights: ["Lasikauppa", "Lasileikkaus", "Korjaukset", "Nouto myymälästä"],
    img: IMAGES.hero,
  },
];

function Services() {
  return (
    <section id="palvelut" className="py-16 md:py-24">
      <div className="container">
        <AnimSection className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 text-xs font-semibold tracking-wide uppercase" style={{ background: "oklch(0.58 0.18 230 / 0.1)", color: "oklch(0.45 0.18 230)" }}>
            Palvelumme
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.02em" }}>
            Kaikki lasityöt — yhdestä paikasta
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-xl mx-auto">
            Lasi Yritys hoitaa kaikki lasitustyöt alueella ja lähialueilla. Yli 34 vuoden kokemus takaa laadukkaan lopputuloksen.
          </p>
        </AnimSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc, i) => (
            <AnimSection key={svc.title} delay={`delay-${Math.min(i + 1, 5)}`}>
              <div className="service-card bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm h-full flex flex-col">
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={svc.img}
                    alt={svc.title}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(5,10,30,0.55) 0%, transparent 60%)" }} />
                  <div className="absolute bottom-3 left-4 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "oklch(0.58 0.18 230)" }}>
                      <span className="text-white">{svc.icon}</span>
                    </div>
                    <h3 className="text-white font-bold text-base" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{svc.title}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-gray-500 text-sm mb-4 leading-relaxed">{svc.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {svc.highlights.map((h) => (
                      <span key={h} className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: "oklch(0.96 0.01 220)", color: "oklch(0.35 0.08 240)" }}>
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimSection>
          ))}

          {/* CTA card */}
          <AnimSection delay="delay-5">
            <div
              className="rounded-2xl p-6 flex flex-col justify-between h-full min-h-[280px]"
              style={{ background: "linear-gradient(135deg, oklch(0.12 0.01 250) 0%, oklch(0.22 0.06 240) 100%)" }}
            >
              <div>
                <h3 className="text-white text-xl font-bold mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Tarvitsetko lasityön?
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Ota yhteyttä — arvioimme työn ja annamme tarjouksen. Palvelemme alueella ja koko Pohjois-Savossa.
                </p>
              </div>
              <button
                onClick={() => { const el = document.getElementById("yhteystiedot"); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" }); }}
                className="btn-amber flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold w-full"
              >
                Pyydä maksuton arvio <ArrowRight size={16} />
              </button>
            </div>
          </AnimSection>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   ABOUT / WHY US SECTION
   ============================================================ */
function About() {
  const reasons = [
    { icon: <Award size={20} />, title: "34+ vuotta kokemusta", desc: "Perustettu 1991. Sukupolvien kokemus lasitusalalta alueella." },
    { icon: <MapPin size={20} />, title: "Paikallinen yrittäjä", desc: "Tunnemme alueen ja asiakkaamme henkilökohtaisesti. Soitat suoraan yrittäjälle." },
    { icon: <Clock size={20} />, title: "Nopea palvelu", desc: "Rikkonainen ikkuna on kiireellinen asia. Hoidamme korjaukset nopeasti." },
    { icon: <CheckCircle size={20} />, title: "Laadukas työ", desc: "Ammattitaitoinen asennus ja korkealaatuiset materiaalit jokaiseen kohteeseen." },
  ];

  return (
    <section id="yritys" className="py-16 md:py-24 diagonal-top" style={{ background: "oklch(0.96 0.01 220)" }}>
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <AnimSection>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-xs font-semibold tracking-wide uppercase" style={{ background: "oklch(0.58 0.18 230 / 0.1)", color: "oklch(0.45 0.18 230)" }}>
              Tietoa meistä
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.02em" }}>
              Yrityksen luotetuin<br />lasipalvelu
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              Lasi Yritys Ky on toiminut alueella vuodesta 1991. Yli kolmen vuosikymmenen aikana olemme palvelleet satoja paikallisia asiakkaita — kotitalouksia, taloyhtiöitä ja yrityksiä.
            </p>
            <p className="text-gray-600 text-base leading-relaxed mb-8">
              Palvelumme kattaa kaikki lasitustyöt: ikkunalasien vaihto, terassilasitukset, parvekelasitukset, peilit ja lasikauppa. Toimimme alueella ja koko Pohjois-Savon alueella.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => { const el = document.getElementById("yhteystiedot"); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" }); }}
                className="btn-amber flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold"
              >
                Ota yhteyttä <ArrowRight size={16} />
              </button>
              <a
                href="https://maps.app.goo.gl/ktXxr5NZuZYhsnpQ9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-gray-700 border border-gray-200 hover:bg-white transition-colors"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <MapPin size={16} /> Katso kartalla
              </a>
            </div>
          </AnimSection>

          {/* Reasons grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reasons.map((r, i) => (
              <AnimSection key={r.title} delay={`delay-${i + 1}`}>
                <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm h-full">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: "oklch(0.58 0.18 230 / 0.12)" }}>
                    <span style={{ color: "oklch(0.58 0.18 230)" }}>{r.icon}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{r.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   TESTIMONIALS
   ============================================================ */
const REVIEWS = [
  { name: "Taru Kovero", text: "Hyvää, nopeaa ja ammattitaitoista palvelua. Suosittelen!", stars: 5, time: "6 kk sitten" },
  { name: "Anne Jääskeläinen", text: "Ystävällistä ja nopeaa palvelua! Erittäin tyytyväinen.", stars: 5, time: "5 vuotta sitten" },
  { name: "Janne Kolehmainen", text: "Hyvää palvelua. Tyytyväinen tilaukseen.", stars: 5, time: "4 vuotta sitten" },
  { name: "Pentti Soininen", text: "Huippuyritys. Suosittelen kaikille.", stars: 5, time: "4 vuotta sitten" },
];

function Testimonials() {
  return (
    <section id="arvostelut" className="py-16 md:py-24">
      <div className="container">
        <AnimSection className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 text-xs font-semibold tracking-wide uppercase" style={{ background: "oklch(0.58 0.18 230 / 0.1)", color: "oklch(0.45 0.18 230)" }}>
            Asiakasarvostelut
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.02em" }}>
            Mitä asiakkaat sanovat
          </h2>
          <div className="flex items-center justify-center gap-2 mb-3">
            {[1,2,3,4,5].map(s => <Star key={s} size={20} className={s <= 4 ? "star-filled" : ""} style={s === 5 ? { color: "#f59e0b", opacity: 0.5 } : {}} fill={s <= 4 ? "#f59e0b" : "none"} />)}
            <span className="font-bold text-gray-900 ml-1">4.5</span>
            <span className="text-gray-500 text-sm">/ 11 Google-arvostelua</span>
          </div>
          <a href="https://maps.app.goo.gl/ktXxr5NZuZYhsnpQ9" target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:underline" style={{ color: "oklch(0.58 0.18 230)" }}>
            Lue kaikki arvostelut Googlessa →
          </a>
        </AnimSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {REVIEWS.map((r, i) => (
            <AnimSection key={r.name} delay={`delay-${i + 1}`}>
              <div className="testimonial-card bg-white rounded-2xl p-5 border border-gray-100 shadow-sm h-full flex flex-col">
                <div className="flex items-center gap-1 mb-3">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={14} fill={s <= r.stars ? "#f59e0b" : "none"} style={{ color: "#f59e0b" }} />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed italic flex-1 mb-4">"{r.text}"</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: "oklch(0.58 0.18 230)" }}>
                      {r.name[0]}
                    </div>
                    <span className="text-sm font-semibold text-gray-800" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{r.name}</span>
                  </div>
                  <span className="text-xs text-gray-400">{r.time}</span>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FAQ SECTION
   ============================================================ */
const FAQS = [
  { q: "Millä alueella toimitte?", a: "Toimimme pääasiassa alueella ja koko Pohjois-Savon alueella. Ota yhteyttä ja kerro sijaintisi, niin sovitaan käynti." },
  { q: "Kuinka nopeasti saatte rikkonaisen ikkunan korjattua?", a: "Pyrimme hoitamaan kiireelliset korjaukset mahdollisimman nopeasti. Ota yhteyttä ja sovitaan aikataulu tilanteen mukaan." },
  { q: "Teettekö myös terassilasituksia mökeille?", a: "Kyllä! Teemme terassilasituksia sekä omakotitaloihin, mökeille että taloyhtiöihin. Mittaamme ja asennamme paikan päällä." },
  { q: "Voiko teiltä ostaa laseja suoraan myymälästä?", a: "Kyllä, myymälässämme Vasaratiella on lasikauppa. Leikkaamme lasit mittojen mukaan. Tule käymään tai soita ensin." },
  { q: "Teettekö parvekelasituksia taloyhtiöihin?", a: "Kyllä. Palvelemme sekä yksityisiä asiakkaita että taloyhtiöitä. Pyydä tarjous, niin käymme katsomassa kohteen." },
  { q: "Miten saan tarjouksen?", a: "Helpoin tapa on soittaa tai lähettää sähköpostia. Voit myös täyttää yhteydenottolomakkeen sivulta — otamme yhteyttä mahdollisimman pian." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="ukk" className="py-16 md:py-24 diagonal-top" style={{ background: "oklch(0.96 0.01 220)" }}>
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <AnimSection className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 text-xs font-semibold tracking-wide uppercase" style={{ background: "oklch(0.58 0.18 230 / 0.1)", color: "oklch(0.45 0.18 230)" }}>
              Usein kysyttyä
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.02em" }}>
              Vastauksia yleisimpiin kysymyksiin
            </h2>
          </AnimSection>

          <div className="flex flex-col gap-2">
            {FAQS.map((faq, i) => (
              <AnimSection key={i} delay={`delay-${Math.min(i + 1, 5)}`}>
                <div className="faq-item bg-white rounded-xl overflow-hidden border border-gray-100">
                  <button
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4"
                    onClick={() => setOpen(open === i ? null : i)}
                  >
                    <span className="font-semibold text-gray-900 text-sm md:text-base" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className="flex-shrink-0 transition-transform duration-200"
                      style={{ color: "oklch(0.58 0.18 230)", transform: open === i ? "rotate(180deg)" : "rotate(0deg)" }}
                    />
                  </button>
                  {open === i && (
                    <div className="px-5 pb-4">
                      <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CONTACT SECTION
   ============================================================ */
function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Yhteydenotto – " + form.name);
    const body = encodeURIComponent(
      `Nimi: ${form.name}\nPuhelin: ${form.phone}\nSähköposti: ${form.email}\n\nViesti:\n${form.message}`
    );
    window.location.href = `mailto:kaupunkininfo@esimerkkigmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="yhteystiedot" className="py-16 md:py-24">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <AnimSection>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-xs font-semibold tracking-wide uppercase" style={{ background: "oklch(0.58 0.18 230 / 0.1)", color: "oklch(0.45 0.18 230)" }}>
              Ota yhteyttä
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.02em" }}>
              Pyydä maksuton<br />arvio
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-8">
              Ota yhteyttä puhelimitse, sähköpostilla tai täyttämällä lomake. Vastaamme mahdollisimman pian ja sovimme käynnin tai tarjouksen.
            </p>

            <div className="flex flex-col gap-4 mb-8">
              <a href="tel:+358405662068" className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "oklch(0.58 0.18 230 / 0.12)" }}>
                  <Phone size={18} style={{ color: "oklch(0.58 0.18 230)" }} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">Puhelin</div>
                  <div className="font-semibold text-gray-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>040 566 2068</div>
                </div>
              </a>
              <a href="mailto:kaupunkininfo@esimerkkigmail.com" className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "oklch(0.58 0.18 230 / 0.12)" }}>
                  <Mail size={18} style={{ color: "oklch(0.58 0.18 230)" }} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">Sähköposti</div>
                  <div className="font-semibold text-gray-900 text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>kaupunkininfo@esimerkkigmail.com</div>
                </div>
              </a>
              <a href="https://maps.app.goo.gl/ktXxr5NZuZYhsnpQ9" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "oklch(0.58 0.18 230 / 0.12)" }}>
                  <MapPin size={18} style={{ color: "oklch(0.58 0.18 230)" }} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">Osoite</div>
                  <div className="font-semibold text-gray-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Vasaratie 4, 73300 Kaupunki</div>
                </div>
              </a>
            </div>

            <div className="p-4 rounded-xl" style={{ background: "oklch(0.58 0.18 230 / 0.08)", border: "1px solid oklch(0.58 0.18 230 / 0.2)" }}>
              <div className="flex items-center gap-2 mb-1">
                <Clock size={15} style={{ color: "oklch(0.58 0.18 230)" }} />
                <span className="text-sm font-semibold text-gray-800" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Aukioloajat</span>
              </div>
              <p className="text-sm text-gray-600">Ma–Pe 9:00–17:00</p>
            </div>
          </AnimSection>

          {/* Form */}
          <AnimSection delay="delay-2">
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
              {sent ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "oklch(0.58 0.18 230 / 0.12)" }}>
                    <CheckCircle size={28} style={{ color: "oklch(0.58 0.18 230)" }} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Kiitos yhteydenotosta!</h3>
                  <p className="text-gray-500 text-sm">Sähköpostiohjelma avautui. Lähetä viesti ja palaamme asiaan mahdollisimman pian.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Lähetä viesti</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">Nimi *</label>
                      <input
                        type="text"
                        required
                        className="contact-input"
                        placeholder="Etunimi Sukunimi"
                        value={form.name}
                        onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">Puhelin</label>
                      <input
                        type="tel"
                        className="contact-input"
                        placeholder="040 123 4567"
                        value={form.phone}
                        onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Sähköposti *</label>
                    <input
                      type="email"
                      required
                      className="contact-input"
                      placeholder="sinun@email.fi"
                      value={form.email}
                      onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Viesti *</label>
                    <textarea
                      required
                      rows={4}
                      className="contact-input resize-none"
                      placeholder="Kerro lyhyesti mitä tarvitset — esim. rikkonainen ikkuna, terassilasitus, peili..."
                      value={form.message}
                      onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                    />
                  </div>
                  <button type="submit" className="btn-amber flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-base font-bold w-full mt-1">
                    Lähetä viesti <ArrowRight size={18} />
                  </button>
                  <p className="text-xs text-gray-400 text-center">Vastaamme mahdollisimman pian.</p>
                </form>
              )}
            </div>
          </AnimSection>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FINAL CTA BANNER
   ============================================================ */
function CTABanner() {
  return (
    <section className="py-16 md:py-20" style={{ background: "linear-gradient(135deg, oklch(0.12 0.01 250) 0%, oklch(0.22 0.08 240) 100%)" }}>
      <div className="container text-center">
        <AnimSection>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.02em" }}>
            Tarvitsetko lasityön?<br />
            <span style={{ color: "oklch(0.78 0.16 220)" }}>Ota yhteyttä tänään.</span>
          </h2>
          <p className="text-white/70 text-base mb-8 max-w-lg mx-auto">
            Yli 34 vuoden kokemus. Paikallinen palvelu. Nopea toimitusaika. Pyydä maksuton arvio.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            {["✓ Maksuton arvio", "✓ Nopea palvelu", "✓ Paikallinen yrittäjä"].map(b => (
              <span key={b} className="text-sm font-medium text-white/80">{b}</span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
            <button
              onClick={() => { const el = document.getElementById("yhteystiedot"); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" }); }}
              className="btn-amber flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-base font-bold"
            >
              Pyydä maksuton arvio <ArrowRight size={18} />
            </button>
            <a
              href="tel:+358405662068"
              className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-base font-semibold text-white transition-all hover:bg-white/10"
              style={{ border: "1.5px solid rgba(255,255,255,0.35)", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <Phone size={18} /> 040 566 2068
            </a>
          </div>
        </AnimSection>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-10 border-t border-gray-100" style={{ background: "oklch(0.96 0.01 220)" }}>
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "oklch(0.58 0.18 230)" }}>
                <Layers size={16} className="text-white" />
              </div>
              <span className="font-bold text-gray-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Lasi Yritys</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">Paikallinen lasitusalan asiantuntija alueella vuodesta 1991. Y-tunnus: 0832223-1</p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-gray-900 text-sm mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Yhteystiedot</h4>
            <div className="flex flex-col gap-2 text-sm text-gray-600">
              <a href="tel:+358405662068" className="flex items-center gap-2 hover:text-gray-900 transition-colors">
                <Phone size={14} style={{ color: "oklch(0.58 0.18 230)" }} /> 040 566 2068
              </a>
              <a href="mailto:kaupunkininfo@esimerkkigmail.com" className="flex items-center gap-2 hover:text-gray-900 transition-colors">
                <Mail size={14} style={{ color: "oklch(0.58 0.18 230)" }} /> kaupunkininfo@esimerkkigmail.com
              </a>
              <a href="https://maps.app.goo.gl/ktXxr5NZuZYhsnpQ9" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gray-900 transition-colors">
                <MapPin size={14} style={{ color: "oklch(0.58 0.18 230)" }} /> Vasaratie 4, 73300 Kaupunki
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-gray-900 text-sm mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Palvelut</h4>
            <div className="flex flex-col gap-1.5 text-sm text-gray-600">
              {["Ikkunalasit", "Terassilasitukset", "Parvekelasitukset", "Peilit & Sisälasit", "Lasikauppa"].map(s => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <span>© {year} Lasi Yritys Ky. Kaikki oikeudet pidätetään.</span>
          <a href="https://maps.app.goo.gl/ktXxr5NZuZYhsnpQ9" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-gray-600 transition-colors">
            <Star size={12} className="star-filled" fill="#f59e0b" /> 4.5 Google-arvostelut
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   MOBILE BOTTOM BAR
   ============================================================ */
function MobileBottomBar() {
  return (
    <div className="mobile-bottom-bar md:hidden border-t border-gray-100" style={{ background: "white" }}>
      <a
        href="tel:+358405662068"
        className="flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold border-r border-gray-100"
        style={{ color: "oklch(0.58 0.18 230)", fontFamily: "'Space Grotesk', sans-serif" }}
      >
        <Phone size={17} /> Soita
      </a>
      <button
        onClick={() => { const el = document.getElementById("yhteystiedot"); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: "smooth" }); }}
        className="flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-white btn-amber"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Pyydä tarjous <ArrowRight size={15} />
      </button>
    </div>
  );
}

/* ============================================================
   PAGE EXPORT
   ============================================================ */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col pb-[56px] md:pb-0">
      <Navbar />
      <main className="flex-1" style={{ isolation: "isolate" }}>
        <Hero />
        <TrustBar />
        <Services />
        <About />
        <Testimonials />
        <FAQ />
        <Contact />
        <CTABanner />
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
      {/* Portfolio footer */}
      <div style={{textAlign:"center",padding:"14px",fontSize:"12px",color:"#999",borderTop:"1px solid rgba(0,0,0,0.1)"}}>
        Toteutettu{" "}<a href="https://webwelho.com" style={{color:"#666",textDecoration:"none"}}>WebWelho</a>{" "}Perus-paketilla · webwelho.com
      </div>
  );
}
