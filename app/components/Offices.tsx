"use client";

import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap } from "leaflet";
import { useEffect, useRef, useState } from "react";
import { offices } from "./data";
import { Icon } from "./icons";

export default function Offices() {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let cancelled = false;

    // Leaflet needs the browser, and is only loaded once the map is close to view.
    const io = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const L = await import("leaflet");
        if (cancelled) return;
        const m = L.map(el, { scrollWheelZoom: false, zoomSnap: 0.25 });
        m.fitBounds(offices.map((o) => o.position), { padding: [60, 60] });
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 18,
          className: "map-tiles",
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(m);
        const icon = L.divIcon({
          className: "map-pin",
          iconSize: [46, 46],
          html: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22s-7.5-6.5-7.5-12.5a7.5 7.5 0 0115 0C19.5 15.5 12 22 12 22zm0-9.5a3 3 0 100-6 3 3 0 000 6z"/></svg>',
        });
        for (const o of offices) {
          L.marker(o.position, { icon, title: `${o.city} office` }).bindPopup(`<b>${o.city} Office</b><br>${o.address}`).addTo(m);
        }
        map.current = m;
      },
      { rootMargin: "300px" },
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      map.current?.remove();
      map.current = null;
    };
  }, []);

  function show(i: number) {
    setSelected(i);
    map.current?.flyTo(offices[i].position, 11);
  }

  return (
    <>
      <div ref={box} className="relative z-0 h-96 w-full bg-slate-200" role="region" aria-label="Map of our offices" />
      <div className="bg-[#21425e] px-4 py-10 text-white">
        <ul className="mx-auto grid max-w-[1138px] gap-8 md:grid-cols-3">
          {offices.map((o, i) => (
            <li key={o.city} className={`space-y-3 border-l-2 pl-5 text-xs transition-colors ${selected === i ? "border-brand" : "border-white/15"}`}>
              <h3>
                <button type="button" onClick={() => show(i)} className="cursor-pointer font-display text-sm font-bold uppercase hover:text-brand" title="Show on map">
                  {o.city}
                </button>
              </h3>
              <p className="flex gap-3"><Icon name="pin" /> {o.address}</p>
              <p className="flex gap-3"><Icon name="phone" /> {o.phone}</p>
              <p className="flex gap-3">
                <Icon name="mail" />
                <a href={`mailto:${o.email}`} className="text-brand hover:underline">{o.email}</a>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
