"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FreightIcon, Icon, type Freight } from "./icons";

const slides: { icon: Freight; tab: string; image: string; title: [string, string]; text: string }[] = [
  { icon: "road", tab: "Road Freight", image: "/images/hero-road.jpg", title: ["Nationwide", "Transportation"], text: "Full and part truckload movement planned around your schedule, from pickup to doorstep." },
  { icon: "air", tab: "Air Freight", image: "/images/hero-air.jpg", title: ["Priority", "Air Cargo"], text: "When time matters most, we move urgent and high-value consignments by air." },
  { icon: "sea", tab: "Sea Freight", image: "/images/hero-sea.jpg", title: ["Global Ocean", "Shipping"], text: "Container bookings, port handling and customs support managed by one team." },
  { icon: "warehouse", tab: "Warehousing", image: "/images/hero-warehouse.jpg", title: ["Smart", "Warehousing"], text: "Secure storage, stock control and order fulfilment close to your customers." },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), 6500);
    return () => clearTimeout(t);
  }, [index, auto]);

  const slide = slides[index];

  return (
    <section id="home" className="bg-navy text-white">
      <div className="relative flex h-[clamp(42rem,92vh,47rem)] flex-col">
        {slides.map((s, i) => (
          <div key={s.image} className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}>
            <Image src={s.image} alt="" fill sizes="100vw" loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} className={`object-cover max-md:object-[58%_center] ${i === index ? "zoom" : ""}`} />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/10 to-navy/60" />

        <div className="relative mx-auto w-full max-w-[1170px] flex-1 px-4 pt-32 md:pt-48">
          <div key={index} className="rise max-w-md bg-navy/75 p-7 backdrop-blur-[2px] sm:p-12">
            <span className="mb-6 block h-0.5 w-11 bg-brand" />
            <h1 className="font-display text-3xl font-light uppercase leading-tight tracking-wide sm:text-4xl">
              {slide.title[0]}
              <br />
              {slide.title[1]}
            </h1>
            <p className="mt-5 max-w-72">{slide.text}</p>
            <a href="#quote" className="btn mt-6 bg-brand text-white">Get a quote <Icon name="arrow" /></a>
          </div>
        </div>

        <div className="relative mx-auto grid w-full max-w-[970px] grid-cols-4">
          {slides.map((s, i) => (
            <button
              key={s.tab}
              type="button"
              aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                setAuto(false);
              }}
              className="group cursor-pointer"
            >
              <span className={`flex h-24 items-end justify-center pb-3 transition duration-300 group-hover:-translate-y-2 ${i === index ? "text-brand" : "text-white"}`}>
                <FreightIcon name={s.icon} className={`w-16 sm:w-24 ${i === index ? "float" : ""}`} />
              </span>
              <span className="block h-0.5">
                {i === index && <span key={`${index}-${auto}`} className={`block h-full bg-white ${auto ? "fill" : ""}`} />}
              </span>
              <span className="relative z-10 flex h-14 items-center justify-center px-1 text-center font-display text-xs font-semibold leading-tight transition-colors group-hover:text-brand sm:text-sm">
                {s.tab}
              </span>
            </button>
          ))}
        </div>
        {/* Navy strip behind the tab labels */}
        <div className="absolute inset-x-0 bottom-0 h-14 bg-navy" />
      </div>
    </section>
  );
}
