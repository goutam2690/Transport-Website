"use client";

import { useEffect, useState } from "react";
import { company, offices } from "./data";
import { Icon, Logo } from "./icons";

const links = [
  ["home", "Home"],
  ["services", "Services"],
  ["about", "About"],
  ["fleet", "Fleet"],
  ["news", "News"],
  ["contact", "Contacts"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [stuck, setStuck] = useState(false);
  const [office, setOffice] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setStuck(scrollY > 60);
      // Pick the linked section that starts closest above the reading line, in page order.
      let current = "home";
      let best = -Infinity;
      for (const [id] of links) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= innerHeight * 0.4 && top > best) {
          best = top;
          current = id;
        }
      }
      const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? "contact" : current);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const select = "cursor-pointer appearance-none bg-transparent pr-6 outline-offset-4 [&>option]:text-navy";
  const current = offices[office];

  return (
    <header className="absolute inset-x-0 top-0 z-50 text-white">
      <div className="hidden bg-navy/60 text-xs md:block">
        <div className="mx-auto flex h-11 max-w-[1170px] items-stretch justify-between gap-4 px-4">
          <label className="relative flex items-center">
            <span className="sr-only">Language</span>
            <select className={select} defaultValue="en">
              <option value="en">English</option>
            </select>
            <Icon name="chevron" className="pointer-events-none absolute right-0 size-3.5" />
          </label>
          <a href={`tel:${current.phone.replaceAll(" ", "")}`} className="flex items-center gap-2 hover:text-brand">
            <Icon name="phone" className="size-4 text-brand" /> CALL US: {current.phone}
          </a>
          <a href={`mailto:${current.email}`} className="hidden items-center gap-2 hover:text-brand lg:flex">
            <Icon name="mail" className="size-4 text-brand" /> {current.email}
          </a>
          <span className="flex items-center gap-2">
            <Icon name="clock" className="size-4 text-brand" /> {company.hours}
          </span>
          <label className="relative flex items-center gap-3 bg-brand px-4">
            <Icon name="globe" />
            <span className="sr-only">Office</span>
            <select className={`${select} min-w-28`} value={office} onChange={(e) => setOffice(Number(e.target.value))}>
              {offices.map((o, i) => (
                <option key={o.city} value={i}>{o.city} Office</option>
              ))}
            </select>
            <Icon name="chevron" className="pointer-events-none absolute right-4 size-3.5" />
          </label>
        </div>
      </div>

      <div className={stuck ? "rise fixed inset-x-0 top-0 bg-navy/95 shadow-lg backdrop-blur" : open ? "bg-navy" : ""}>
        <div className={`relative mx-auto flex max-w-[1170px] items-center justify-between px-4 transition-all ${stuck ? "h-16" : "h-20"}`}>
          <a href="#home" aria-label="SwiftHaul home"><Logo /></a>
          <nav id="nav" aria-label="Main" className={`absolute inset-x-0 top-full flex-col bg-navy px-4 pb-4 lg:static lg:ml-auto lg:flex lg:h-full lg:flex-row lg:items-stretch lg:gap-11 lg:bg-transparent lg:p-0 ${open ? "flex" : "hidden"}`}>
            {links.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                aria-current={active === id ? "true" : undefined}
                className={`relative flex items-center py-3 font-display text-sm font-semibold transition-colors after:absolute after:bottom-0 after:left-0 after:h-[3px] after:bg-brand after:transition-all hover:text-brand lg:py-0 ${active === id ? "after:w-full" : "after:w-0 hover:after:w-full"}`}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 lg:ml-16 lg:border-l lg:border-white/25 lg:pl-5">
            <button type="button" popoverTarget="track" aria-label="Track your shipment" title="Track your shipment" className="cursor-pointer p-2 transition hover:scale-110 hover:text-brand">
              <Icon name="track" className="size-8" stroke={1.2} />
            </button>
            <button type="button" className="cursor-pointer p-2 lg:hidden" aria-label="Toggle menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
              <Icon name={open ? "close" : "menu"} className="size-7" />
            </button>
          </div>
        </div>
      </div>
      {!stuck && <div className="mx-auto hidden max-w-[1138px] border-b border-white/30 lg:block" />}
    </header>
  );
}
