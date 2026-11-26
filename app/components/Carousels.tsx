"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { Title } from "./ui";

/** Cycles through `count` pages until the visitor picks one. Hover and focus pause it. */
function useCarousel(count: number, delay: number) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (picked || held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), delay);
    return () => clearTimeout(t);
  }, [index, picked, held, count, delay]);

  return {
    index,
    pick: (i: number) => {
      setIndex(i);
      setPicked(true);
    },
    pause: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      onFocus: () => setHeld(true),
      onBlur: () => setHeld(false),
    },
  };
}

function Dots({ count, index, pick, label }: { count: number; index: number; pick: (i: number) => void; label: string }) {
  return (
    <div className="flex items-center">
      {Array.from({ length: count }, (_, i) => (
        <button key={i} type="button" aria-label={`${label} ${i + 1}`} aria-current={i === index} onClick={() => pick(i)} className="grid size-6 cursor-pointer place-items-center">
          <span className={`rounded-full transition-all ${i === index ? "size-2.5 border border-brand" : "size-1 bg-slate-400"}`} />
        </button>
      ))}
    </div>
  );
}

const services = [
  { image: "packing", title: "Packaging and storage", text: "Protective packing and dedicated or shared storage space, matched to your goods and volumes." },
  { image: "forklift", title: "Freight forwarding", text: "We book carriers, prepare documents and coordinate every hand-over on the route." },
  { image: "manager", title: "Supply chain solutions", text: "A scalable plan for sourcing, stock and delivery, managed with clear reporting." },
  { image: "highway", title: "Road transport", text: "Container, open body and refrigerated vehicles for city and inter-state movement." },
  { image: "ship", title: "Ocean freight", text: "Full and shared container shipping with port handling and customs assistance." },
  { image: "depot", title: "Warehousing", text: "Receiving, inventory control and dispatch from secure, well organised depots." },
];

export function Services() {
  const { index, pick, pause } = useCarousel(2, 7000);

  return (
    <div className="mx-auto grid max-w-[1170px] gap-6 px-4 lg:grid-cols-4" {...pause}>
      <div className="flex flex-col">
        <Title light>
          Special
          <br />
          services
        </Title>
        <p className="mt-6 text-white/60">
          Our special services team looks after the details of your logistics and forwarding needs, so every consignment gets the handling it requires.
        </p>
        <div className="mt-5">
          <Dots count={2} index={index} pick={pick} label="Show services page" />
        </div>
      </div>
      <div key={index} className="grid gap-6 sm:grid-cols-3 lg:col-span-3">
        {services.slice(index * 3, index * 3 + 3).map((s, i) => (
          <article key={s.title} className="rise group flex flex-col bg-white transition-shadow duration-300 hover:shadow-2xl" style={{ animationDelay: `${i * 130}ms` }}>
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image src={`/images/${s.image}.jpg`} alt="" fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
            </div>
            <div className="relative flex-1 p-6">
              <span className="absolute left-0 top-0 h-1 w-0 bg-brand transition-all duration-500 group-hover:w-full" />
              <h3 className="font-display text-sm font-semibold uppercase text-navy transition-colors group-hover:text-brand-dark">{s.title}</h3>
              <p className="mt-3 text-[0.8rem]">{s.text}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

const news = [
  { day: "23", month: "Nov", image: "highway", title: "New daily road service on key routes", text: "Scheduled departures now run every day between our main hubs.", more: "Bookings made before noon are planned for the next available departure. Ask your office for the route list and cut-off times." },
  { day: "12", month: "Nov", image: "ship", title: "Shared containers for smaller exporters", text: "Ship less than a full container without paying for empty space.", more: "Cargo is consolidated at our depot, documented separately and tracked under its own booking ID." },
  { day: "02", month: "Nov", image: "depot", title: "Extra storage space for the busy season", text: "More racking and loading bays to absorb peak demand.", more: "Short-term storage is available by the pallet, with inward and outward reports for every customer." },
];

function NewsCard({ item }: { item: (typeof news)[number] }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="rise group grid border border-slate-200 sm:grid-cols-2">
      <div className="relative min-h-64 overflow-hidden">
        <Image src={`/images/${item.image}.jpg`} alt="" fill sizes="(min-width: 640px) 290px, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
        <p className="absolute right-0 top-0 bg-brand px-4 py-2 text-center leading-tight text-white">
          <span className="block font-display text-2xl">{item.day}</span>
          <span className="text-xs uppercase">{item.month}</span>
        </p>
      </div>
      <div className="p-7">
        <h3 className="font-display text-xl leading-snug text-navy">{item.title}</h3>
        <p className="mt-3 text-[0.8rem]">{item.text}</p>
        {open && <p className="rise mt-3 text-[0.8rem]">{item.more}</p>}
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="mt-4 cursor-pointer text-brand-dark hover:text-navy">
          {open ? "show less ←" : "learn more →"}
        </button>
      </div>
    </article>
  );
}

export function News() {
  const { index, pick, pause } = useCarousel(news.length, 7000);
  const [all, setAll] = useState(false);

  return (
    <div {...pause}>
      <div className="grid gap-5">
        {(all ? news : [news[index]]).map((item) => (
          <NewsCard key={item.title} item={item} />
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between">
        {all ? <span /> : <Dots count={news.length} index={index} pick={pick} label="Show news" />}
        <button type="button" aria-expanded={all} onClick={() => setAll(!all)} className="btn text-navy hover:bg-brand hover:text-white">
          {all ? "Show less" : "All news"} <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}

const reviews = [
  { name: "Anita Sharma", role: "Operations Head, sample company", text: "The team returns calls quickly and answered every question we had. Our dispatches are far easier to plan now." },
  { name: "Rahul Verma", role: "Director, sample company", text: "They handled the container booking and paperwork from start to finish. One contact, clear pricing and no surprises." },
  { name: "Farah Khan", role: "Founder, sample company", text: "Our urgent air consignments arrive safely, and we always know where they are along the way." },
];

export function Testimonials() {
  const { index, pick, pause } = useCarousel(reviews.length, 6000);
  const review = reviews[index];

  return (
    <div className="bg-white/95 px-7 py-10 text-center shadow-xl sm:px-14" {...pause}>
      <span className="mx-auto grid size-14 place-items-center rounded-full border border-brand font-display text-5xl leading-none text-brand" aria-hidden="true">
        <span className="translate-y-3">”</span>
      </span>
      <figure key={index} className="rise mt-5 flex min-h-64 flex-col justify-center">
        <blockquote className="font-display text-lg leading-8">{review.text}</blockquote>
        <div className="mx-auto my-6 flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-14 bg-brand" />
          <span className="h-3 font-display text-4xl leading-8 text-brand">“</span>
          <span className="h-px w-14 bg-brand" />
        </div>
        <figcaption>
          <strong className="block font-display text-xs uppercase text-navy">{review.name}</strong>
          <span className="text-xs text-slate-500">{review.role}</span>
        </figcaption>
      </figure>
      <div className="mt-4 flex justify-center">
        <Dots count={reviews.length} index={index} pick={pick} label="Show testimonial" />
      </div>
    </div>
  );
}
