"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Compass,
  Globe2,
  MapPin,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Menu,
  X,
} from "lucide-react";

const destinations = [
  {
    name: "Santorini",
    country: "Cyclades, Greece",
    tag: "Aegean Luxury",
    tours: "42 Curated Experiences",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Kyoto",
    country: "Kansai, Japan",
    tag: "Imperial Heritage",
    tours: "36 Curated Experiences",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Serengeti",
    country: "Tanzania, East Africa",
    tag: "Private Safari",
    tours: "28 Curated Experiences",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Maldives",
    country: "Indian Ocean",
    tag: "Overwater Retreat",
    tours: "31 Curated Experiences",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=85",
  },
];

const tours = [
  {
    id: "santorini",
    title: "Caldera Sunset & Private Yacht Odyssey",
    destination: "Santorini, Greece",
    operator: "Aegean Atelier",
    duration: "6 Days / 5 Nights",
    price: "$3,450",
    rating: "4.9",
    reviews: 128,
    category: "Luxury",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "kyoto",
    title: "Ancient Temples & Private Tea Ceremony",
    destination: "Kyoto, Japan",
    operator: "Kansai Heritage Co.",
    duration: "8 Days / 7 Nights",
    price: "$4,890",
    rating: "5.0",
    reviews: 94,
    category: "Cultural",
    image:
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "serengeti",
    title: "Great Migration Tented Expedition",
    destination: "Serengeti, Tanzania",
    operator: "Savanna Crest",
    duration: "7 Days / 6 Nights",
    price: "$5,200",
    rating: "4.8",
    reviews: 112,
    category: "Safari",
    image:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "alps",
    title: "Glacier Express & Alpine Chalet Retreat",
    destination: "Zermatt, Switzerland",
    operator: "Helvetia Private Journeys",
    duration: "5 Days / 4 Nights",
    price: "$4,150",
    rating: "4.9",
    reviews: 87,
    category: "Luxury",
    image:
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "amalfi",
    title: "Cliffside Villas & Michelin Coastline",
    destination: "Amalfi Coast, Italy",
    operator: "Sirena Collection",
    duration: "6 Days / 5 Nights",
    price: "$3,980",
    rating: "4.9",
    reviews: 104,
    category: "Cultural",
    image:
      "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "maldives",
    title: "Private Atoll Overwater Sanctuary",
    destination: "Baa Atoll, Maldives",
    operator: "Equator Hideaways",
    duration: "7 Days / 6 Nights",
    price: "$6,400",
    rating: "5.0",
    reviews: 156,
    category: "Safari",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=85",
  },
];

const categories = ["All", "Luxury", "Cultural", "Safari"];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredTours =
    activeCategory === "All"
      ? tours.slice(0, 3)
      : tours.filter((t) => t.category === activeCategory).slice(0, 3);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-travora-bg text-travora-ivory">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-travora-gold/10 blur-[130px]" />
        <div className="absolute top-[35%] left-[-12%] h-[460px] w-[460px] rounded-full bg-[#2A4B7C]/25 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[15%] h-[400px] w-[400px] rounded-full bg-travora-gold/8 blur-[140px]" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-travora-gold/15 bg-travora-bg/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <Link href="/" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-travora-gold/50 bg-gradient-to-br from-travora-navy to-travora-bg font-display text-xl font-bold text-travora-gold transition duration-500 group-hover:border-travora-gold group-hover:shadow-[0_0_20px_rgba(216,189,131,0.35)]">
              T
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl font-semibold leading-none tracking-[0.24em] text-travora-ivory">
                TRAVORA
              </span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.28em] text-travora-gold">
                Discover more. Travel better.
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-[13px] font-medium tracking-wide text-travora-ivory/75 lg:flex">
            <Link href="#destinations" className="transition hover:text-travora-gold">
              Destinations
            </Link>
            <Link href="#tours" className="transition hover:text-travora-gold">
              Curated Tours
            </Link>
            <Link href="#ai-planner" className="transition hover:text-travora-gold">
              AI Trip Planner
            </Link>
            <Link href="#operators" className="transition hover:text-travora-gold">
              Operators
            </Link>
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <Link
              href="/sign-in"
              className="text-sm text-travora-ivory/75 transition hover:text-travora-gold"
            >
              Sign In
            </Link>
            <Link
              href="#tours"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-travora-gold px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-travora-bg transition-all duration-300 hover:bg-travora-gold-bright hover:shadow-[0_0_25px_rgba(216,189,131,0.45)]"
            >
              <span>Explore Tours</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-travora-gold/30 p-2 text-travora-gold lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-travora-gold/15 bg-travora-bg/95 px-6 py-5 lg:hidden"
            >
              <div className="flex flex-col gap-4 text-sm">
                <Link href="#destinations" onClick={() => setMobileMenuOpen(false)}>
                  Destinations
                </Link>
                <Link href="#tours" onClick={() => setMobileMenuOpen(false)}>
                  Curated Tours
                </Link>
                <Link href="#ai-planner" onClick={() => setMobileMenuOpen(false)}>
                  AI Trip Planner
                </Link>
                <Link href="#operators" onClick={() => setMobileMenuOpen(false)}>
                  For Operators
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-travora-gold/15">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-12 lg:px-10 lg:py-24">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-travora-gold/35 bg-travora-navy/70 px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-travora-gold"
            >
              <Sparkles className="h-3.5 w-3.5 text-travora-gold" />
              <span>International Luxury Travel Marketplace</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-6 font-display text-5xl font-medium leading-[1.06] text-travora-ivory sm:text-6xl lg:text-7xl"
            >
              Extraordinary journeys,{" "}
              <span className="gold-text-gradient italic">curated with care.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-travora-muted sm:text-lg"
            >
              Connect directly with verified boutique operators across the globe.
              Discover rare destinations, transparent pricing, and tailor-made
              itineraries shaped around your pace.
            </motion.p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="glass-panel mt-9 grid gap-3 rounded-2xl p-3 shadow-2xl shadow-black/50 sm:grid-cols-12"
            >
              <div className="rounded-xl bg-travora-bg/75 px-4 py-3 sm:col-span-5">
                <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-travora-gold">
                  <MapPin className="h-3 w-3" />
                  Destination
                </label>
                <input
                  type="text"
                  placeholder="Where would you like to go?"
                  className="mt-1.5 w-full bg-transparent text-sm text-travora-ivory placeholder:text-travora-muted/60 focus:outline-none"
                />
              </div>

              <div className="rounded-xl bg-travora-bg/75 px-4 py-3 sm:col-span-4">
                <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-travora-gold">
                  <Compass className="h-3 w-3" />
                  Experience Style
                </label>
                <select className="mt-1.5 w-full bg-transparent text-sm text-travora-ivory focus:outline-none">
                  <option className="bg-travora-navy text-travora-ivory">
                    Luxury & Private
                  </option>
                  <option className="bg-travora-navy text-travora-ivory">
                    Cultural Heritage
                  </option>
                  <option className="bg-travora-navy text-travora-ivory">
                    Wildlife Safari
                  </option>
                  <option className="bg-travora-navy text-travora-ivory">
                    Island Retreat
                  </option>
                </select>
              </div>

              <div className="sm:col-span-3">
                <button
                  type="button"
                  className="flex h-full w-full items-center justify-center gap-2 rounded-xl bg-travora-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-travora-bg transition hover:bg-travora-gold-bright hover:shadow-[0_0_25px_rgba(216,189,131,0.45)]"
                >
                  <Search className="h-3.5 w-3.5" />
                  Search
                </button>
              </div>
            </motion.div>

            {/* Metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.45 }}
              className="mt-10 grid grid-cols-3 gap-6 border-t border-travora-gold/15 pt-8"
            >
              <div>
                <p className="font-display text-3xl font-semibold text-travora-gold">
                  140+
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-travora-muted">
                  Verified Operators
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-travora-gold">
                  60+
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-travora-muted">
                  Countries Covered
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-travora-gold">
                  24/7
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-travora-muted">
                  Concierge Support
                </p>
              </div>
            </motion.div>
          </div>

          {/* Hero Visual Stack */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-travora-gold/30 shadow-2xl shadow-black/60 gold-glow">
              <Image
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1100&q=85"
                alt="Turquoise coastline at golden hour"
                fill
                priority
                className="object-cover transition duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-travora-bg via-travora-bg/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-travora-gold/40 bg-travora-bg/70 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-travora-gold">
                  <Star className="h-3 w-3 fill-travora-gold" />
                  Featured Collection
                </span>
                <p className="mt-3 font-display text-3xl text-travora-ivory">
                  The Indian Ocean Reserve
                </p>
                <p className="mt-1.5 text-xs text-travora-muted">
                  Private villas · Seaplane transfers · Bespoke dining
                </p>
              </div>
            </div>

            {/* Floating Glass Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="glass-panel absolute -left-4 top-8 hidden rounded-2xl px-4 py-3 shadow-xl sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-travora-gold/20 text-travora-gold">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-travora-ivory">
                    Verified Operators
                  </p>
                  <p className="text-[10px] text-travora-muted">
                    Vetted by TRAVORA
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section id="destinations" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-travora-gold">
              Curated Destinations
            </p>
            <h2 className="mt-2 font-display text-4xl font-medium text-travora-ivory sm:text-5xl">
              Where will your next chapter unfold?
            </h2>
          </div>
          <Link
            href="#tours"
            className="inline-flex items-center gap-1.5 text-sm text-travora-gold transition hover:translate-x-1"
          >
            <span>View all destinations</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-2xl border border-travora-gold/20 bg-travora-navy shadow-xl shadow-black/40 transition-all duration-500 hover:border-travora-gold/60"
            >
              <Image
                src={dest.image}
                alt={`${dest.name}, ${dest.country}`}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-travora-bg via-travora-bg/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="inline-block rounded-full border border-travora-gold/40 bg-travora-bg/75 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] text-travora-gold">
                  {dest.tag}
                </span>
                <h3 className="mt-3 font-display text-2xl text-travora-ivory">
                  {dest.name}
                </h3>
                <p className="text-xs uppercase tracking-[0.16em] text-travora-muted">
                  {dest.country}
                </p>
                <p className="mt-2 text-[11px] text-travora-gold/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {dest.tours}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Tours Section */}
      <section
        id="tours"
        className="border-y border-travora-gold/15 bg-travora-navy/40"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-travora-gold">
                Signature Experiences
              </p>
              <h2 className="mt-2 font-display text-4xl font-medium text-travora-ivory sm:text-5xl">
                Handpicked tours from verified operators
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-travora-gold text-travora-bg shadow-[0_0_20px_rgba(216,189,131,0.35)]"
                      : "border border-travora-gold/25 bg-travora-bg/60 text-travora-ivory/75 hover:border-travora-gold/60 hover:text-travora-gold"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div layout className="mt-12 grid gap-8 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredTours.map((tour) => (
                <motion.article
                  layout
                  key={tour.id}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -8 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-travora-gold/20 bg-travora-bg shadow-2xl shadow-black/40 transition-colors duration-300 hover:border-travora-gold/60"
                >
                  <div className="relative h-60 w-full overflow-hidden">
                    <Image
                      src={tour.image}
                      alt={tour.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-travora-bg/70 via-transparent to-transparent" />
                    <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-travora-bg/90 px-3 py-1 text-xs font-semibold text-travora-gold backdrop-blur-md">
                      <Star className="h-3 w-3 fill-travora-gold" />
                      {tour.rating}
                    </span>
                    <span className="absolute left-4 top-4 rounded-full border border-travora-gold/40 bg-travora-bg/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-travora-gold">
                      {tour.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-travora-gold">
                      <MapPin className="h-3 w-3" />
                      {tour.destination}
                    </p>
                    <h3 className="mt-2.5 font-display text-2xl leading-snug text-travora-ivory">
                      {tour.title}
                    </h3>
                    <p className="mt-2 flex items-center gap-2 text-xs text-travora-muted">
                      <Users className="h-3.5 w-3.5 text-travora-gold/80" />
                      {tour.operator} · {tour.duration}
                    </p>

                    <div className="mt-auto flex items-center justify-between border-t border-travora-gold/15 pt-5 mt-6">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.18em] text-travora-muted">
                          From
                        </span>
                        <p className="font-display text-2xl font-semibold text-travora-gold">
                          {tour.price}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 rounded-full border border-travora-gold/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-travora-gold transition hover:bg-travora-gold hover:text-travora-bg"
                      >
                        <span>Request Booking</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* AI Planner + Operator Bento Grid */}
      <section id="operators" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div
            id="ai-planner"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel relative overflow-hidden rounded-3xl p-8 lg:col-span-7 lg:p-10"
          >
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-travora-gold/10 blur-3xl" />
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-travora-gold">
              <Sparkles className="h-3.5 w-3.5" />
              For Travellers
            </p>
            <h3 className="mt-3 font-display text-3xl text-travora-ivory sm:text-4xl">
              Personal AI Trip Planning
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-travora-muted">
              Describe your ideal pace, dates, and interests. TRAVORA prepares
              destination suggestions, realistic day-by-day outlines, and
              matching verified operator tours.
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {[
                "Smart Itineraries",
                "Personal Dashboard",
                "Direct Booking Requests",
                "24/7 Concierge",
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-travora-gold/30 bg-travora-bg/60 px-3.5 py-1.5 text-xs text-travora-ivory"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-travora-gold" />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-between rounded-3xl border border-travora-gold/25 bg-gradient-to-br from-travora-navy to-travora-bg p-8 lg:col-span-5 lg:p-10"
          >
            <div>
              <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-travora-gold">
                <Globe2 className="h-3.5 w-3.5" />
                For Travel Operators
              </p>
              <h3 className="mt-3 font-display text-3xl text-travora-ivory">
                Grow with a verified global storefront
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-travora-muted">
                Publish tours, manage availability and pricing, respond to
                booking requests, and build trust through verified reviews and
                platform oversight.
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="/operator"
                className="inline-flex items-center gap-2 rounded-full bg-travora-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-travora-bg transition hover:bg-travora-gold-bright hover:shadow-[0_0_25px_rgba(216,189,131,0.45)]"
              >
                <span>Apply as an Operator</span>
                <Plane className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-travora-gold/15 bg-travora-navy/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-center sm:flex-row sm:text-left lg:px-10">
          <div>
            <p className="font-display text-xl tracking-[0.24em] text-travora-ivory">
              TRAVORA
            </p>
            <p className="mt-1 text-xs text-travora-gold">
              Discover more. Travel better.
            </p>
          </div>
          <p className="text-xs text-travora-muted">
            © {new Date().getFullYear()} TRAVORA International Marketplace. All
            rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}