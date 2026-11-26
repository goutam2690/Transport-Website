"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon, type IconName } from "./icons";

const fleet: { name: string; icon: IconName; image: string; text: string; specs: [string, string][] }[] = [
  { name: "Trucks", icon: "truck", image: "hero-road", text: "GPS-equipped containers, open bodies and refrigerated trailers for city and inter-state routes.", specs: [["Capacity", "1 – 32 tonnes"], ["Coverage", "Pan-India"], ["Best for", "Bulk and retail goods"]] },
  { name: "Cargo ships", icon: "ship", image: "ship", text: "Full and shared container bookings on major international sea lanes.", specs: [["Capacity", "20 ft and 40 ft containers"], ["Coverage", "International ports"], ["Best for", "Heavy export and import"]] },
  { name: "Aircraft", icon: "clients", image: "hero-air", text: "Scheduled and charter air cargo space for time-critical consignments.", specs: [["Capacity", "Up to 100 tonnes"], ["Coverage", "Major airports"], ["Best for", "Urgent and valuable cargo"]] },
];

export function Fleet() {
  const [index, setIndex] = useState(0);
  const item = fleet[index];

  return (
    <>
      <div className="mb-8 flex flex-wrap justify-center gap-3">
        {fleet.map((f, i) => (
          <button key={f.name} type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className={`btn ${i === index ? "bg-brand text-white" : "text-navy hover:bg-brand hover:text-white"}`}>
            {f.name}
          </button>
        ))}
      </div>
      <div key={item.name} className="rise grid border border-slate-200 lg:grid-cols-5">
        <div className="relative aspect-[3/2] overflow-hidden lg:col-span-3 lg:aspect-auto lg:min-h-96">
          <Image src={`/images/${item.image}.jpg`} alt={item.name} fill sizes="(min-width: 1024px) 690px, 100vw" className="zoom object-cover" />
        </div>
        <div className="bg-navy p-8 text-white/75 lg:col-span-2 lg:p-10">
          <span className="mb-6 block h-0.5 w-11 bg-brand" />
          <h3 className="font-display text-2xl font-light uppercase text-white">{item.name}</h3>
          <p className="mt-3">{item.text}</p>
          <dl className="mt-5 divide-y divide-white/15 text-[0.8rem]">
            {item.specs.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-4 py-3">
                <dt className="font-semibold text-white">{term}</dt>
                <dd className="text-right">{value}</dd>
              </div>
            ))}
          </dl>
          <a href="#quote" className="btn mt-6 text-white hover:bg-brand">Book now <Icon name="arrow" /></a>
        </div>
      </div>
    </>
  );
}

// Sample rates in ₹ per kg per 1,000 km. Replace with real pricing.
const rates = { Road: 14, Sea: 9, Air: 85 };
type Mode = keyof typeof rates;

export function Estimator() {
  const [mode, setMode] = useState<Mode>("Road");
  const [weight, setWeight] = useState("500");
  const [distance, setDistance] = useState("1200");

  const estimate = Math.round(((Math.max(0, Number(weight)) * Math.max(0, Number(distance))) / 1000) * rates[mode]);

  return (
    <div className="bg-white p-6 shadow-2xl sm:p-9">
      <fieldset>
        <legend className="mb-2 font-display font-semibold uppercase text-navy">Transport mode</legend>
        <div className="grid grid-cols-3 gap-2">
          {(Object.keys(rates) as Mode[]).map((m) => (
            <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={`cursor-pointer border py-2.5 font-bold uppercase transition-colors ${mode === m ? "border-brand bg-brand text-white" : "border-slate-200 text-navy hover:border-brand"}`}>
              {m}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="font-semibold text-navy">
          Weight (kg)
          <input type="number" min="1" inputMode="numeric" value={weight} onChange={(e) => setWeight(e.target.value)} className="field mt-1 font-normal" />
        </label>
        <label className="font-semibold text-navy">
          Distance (km)
          <input type="number" min="1" inputMode="numeric" value={distance} onChange={(e) => setDistance(e.target.value)} className="field mt-1 font-normal" />
        </label>
      </div>
      <div aria-live="polite" className="mt-6 flex flex-wrap items-center justify-between gap-2 bg-mist px-5 py-4">
        <span className="font-display font-semibold uppercase text-navy">Estimated cost</span>
        <output key={estimate} className="rise font-display text-4xl font-semibold text-brand-dark">₹{estimate.toLocaleString("en-IN")}</output>
      </div>
      <a href="#quote" className="btn mt-6 w-full bg-brand text-white">Get a confirmed quote <Icon name="arrow" /></a>
      <p className="mt-3 text-center text-xs text-slate-500">Sample rates for demonstration only.</p>
    </div>
  );
}
