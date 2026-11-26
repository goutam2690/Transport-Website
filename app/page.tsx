import Image from "next/image";
import { Scene } from "./components/art";
import { News, Services, Testimonials } from "./components/Carousels";
import { company, offices } from "./components/data";
import { Estimator, Fleet } from "./components/Extras";
import { Newsletter, QuoteForm, Tracking } from "./components/Forms";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { Icon, Logo, type IconName } from "./components/icons";
import Offices from "./components/Offices";
import { Counter, Reveal, Title } from "./components/ui";

const stats: { icon: IconName; to: number; label: string }[] = [
  { icon: "projects", to: 320, label: "Projects Done" },
  { icon: "clients", to: 72, label: "Clients Served" },
  { icon: "vehicles", to: 153, label: "Vehicles in Network" },
  { icon: "team", to: 114, label: "People in Team" },
];

const faqs = [
  ["How do I get a freight quote?", "Fill in the free quote form with your route, weight and dimensions. Our team replies with a confirmed price."],
  ["How can I track my shipment?", "Use the map icon in the menu, or “Track your shipment” in the footer, and enter your tracking ID."],
  ["Do you handle fragile or high-value goods?", "Yes. These consignments get protective packing, priority handling and optional transit cover."],
  ["Which transport modes do you offer?", "Road, air and sea freight, plus warehousing. We can combine them on a single booking."],
  ["Are you hiring?", "Send your details to our email address and mention the role and city you are interested in."],
];

const special: { icon: IconName; label: string }[] = [
  { icon: "packaging", label: "Packaging and storage" },
  { icon: "forklift", label: "Warehousing service" },
  { icon: "truck", label: "Ground transport" },
  { icon: "ship", label: "Logistic services" },
];

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: "phone", title: "Book", text: "Share pickup, drop and cargo details." },
  { icon: "packaging", title: "Pack & load", text: "Our team collects and secures your goods." },
  { icon: "truck", title: "Transport", text: "Track progress while we move it." },
  { icon: "projects", title: "Deliver", text: "Received, checked and signed off." },
];

const partners =["NORTHPEAK", "Veltra", "◈ KORIO", "bluecrate", "▲ ARCLINE", "{ zenvo }"];

const useful = ["Services", "About us", "Our fleet", "Price estimate", "Latest news", "Get a quote"];
const usefulLinks = ["#services", "#about", "#fleet", "#estimate", "#news", "#quote"];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <section id="about" className="px-4 py-20">
          <div className="mx-auto grid max-w-[1138px] items-center gap-10 lg:grid-cols-2">
            <Reveal from="left">
              <Title>Welcome to SwiftHaul!</Title>
              <p className="mt-7">
                SwiftHaul keeps business flowing. We plan and run freight movement by road, air and sea, and connect it with warehousing so your supply chain works as one.
              </p>
              <p className="mt-5">
                Our people coordinate every hand-over, share clear updates and solve problems early, giving you practical answers to demanding supply chain questions.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-16 gap-y-4">
                <p className="text-xs">
                  <strong className="block font-display uppercase text-navy">Your Name Here</strong>
                  Founder &amp; Chief Executive Officer
                </p>
                <p className="-rotate-3 font-sign text-3xl text-slate-800" aria-hidden="true">Your Signature</p>
              </div>
            </Reveal>
            <Reveal from="right">
              <div className="group relative aspect-[3/2] overflow-hidden">
                <Image src="/images/welcome.jpg" alt="Business partners shaking hands in an office" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <button type="button" popoverTarget="film" aria-label="Play company animation" className="pulse-ring absolute left-1/2 top-1/2 grid size-[4.5rem] -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-2 border-white bg-brand text-white transition-transform hover:scale-110">
                  <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor" aria-hidden="true"><path d="M7 4l14 8-14 8z" /></svg>
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        <section aria-label="Company figures" className="bg-brand px-4 py-9 text-white">
          <ul className="mx-auto grid max-w-[1138px] gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <li key={s.label}>
                <Reveal delay={i * 130} className="flex items-center gap-5">
                  <Icon name={s.icon} className="size-16" stroke={0.9} />
                  <p>
                    <span className="block font-display text-4xl font-light leading-tight text-navy"><Counter to={s.to} /></span>
                    <span className="text-xs text-navy">{s.label}</span>
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        <section id="services" className="bg-navy py-20">
          <Reveal>
            <Services />
          </Reveal>
        </section>

        <section id="fleet" className="px-4 py-20">
          <div className="mx-auto max-w-[1138px]">
            <Reveal className="mb-10 flex flex-col items-center text-center">
              <Title>Our fleet</Title>
              <p className="mt-3">The right vehicle for every route and every kind of cargo.</p>
            </Reveal>
            <Reveal>
              <Fleet />
            </Reveal>
          </div>
        </section>

        <section aria-label="How it works" className="bg-mist px-4 py-20">
          <Reveal className="mb-12 flex flex-col items-center text-center">
            <Title>How it works</Title>
            <p className="mt-3">Four simple steps from booking to delivery.</p>
          </Reveal>
          <ol className="mx-auto grid max-w-[1138px] gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                {/* Dashed connector to the next step */}
                {i < steps.length - 1 && <span className="absolute left-[calc(50%+4rem)] top-14 hidden w-[calc(100%-5.5rem)] border-t-2 border-dashed border-brand/50 lg:block" />}
                <Reveal delay={i * 180} className="text-center">
                  <div className="group">
                    <span className="relative mx-auto grid size-28 place-items-center rounded-full border border-brand bg-white text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                      <span className="float" style={{ animationDelay: `${i * -0.7}s` }}>
                        <Icon name={s.icon} className="size-12" stroke={1} />
                      </span>
                      <b className="absolute -right-1 -top-1 grid size-9 place-items-center rounded-full bg-navy font-display text-white">{i + 1}</b>
                    </span>
                    <h3 className="mt-5 font-display text-base font-semibold uppercase text-navy">{s.title}</h3>
                    <p className="mt-1 text-[0.8rem]">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        <section className="relative overflow-hidden bg-slate-100">
          <div className="absolute inset-y-0 right-0 w-full md:w-3/5">
            <Image src="/images/support.jpg" alt="" fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover object-[50%_25%]" />
          </div>
          <div className="absolute inset-0 bg-white/80 md:bg-transparent md:bg-gradient-to-r md:from-slate-100 md:from-40% md:via-slate-100/60 md:via-55% md:to-transparent md:to-75%" />
          <div className="relative mx-auto flex min-h-72 max-w-[1170px] items-center px-4 py-12">
            <Reveal from="left" className="max-w-xl">
              <h2 className="font-display text-3xl leading-tight text-navy">Reach your destination safe and sound</h2>
              <p className="mt-3 text-navy">
                Whatever the size of your shipment, we take care of your cargo and work to deliver it safely and on time.
              </p>
              <a href="#quote" className="btn mt-6 bg-brand text-white">Contact now <Icon name="arrow" /></a>
            </Reveal>
          </div>
        </section>

        <section className="px-4 py-20">
          <div className="mx-auto grid max-w-[1138px] gap-12 lg:grid-cols-2 lg:gap-6">
            <div id="news" className="scroll-mt-20">
              <Reveal>
                <Title>Latest news</Title>
                <div className="mt-8">
                  <News />
                </div>
              </Reveal>
            </div>
            <Reveal delay={150}>
              <Title>FAQ</Title>
              <div className="mt-8">
                {faqs.map(([question, answer], i) => (
                  <details key={question} name="faq" open={i === 0} className="group -mt-px">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 border border-slate-200 px-6 py-3 font-display text-[0.95rem] text-navy transition-colors hover:text-brand-dark group-open:border-brand group-open:bg-brand group-open:text-white">
                      {question}
                      <Icon name="chevron" className="size-4 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="rise px-6 py-5 text-[0.8rem]">{answer}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section aria-label="Testimonials" className="relative overflow-hidden bg-slate-200">
          <Image src="/images/client.jpg" alt="" fill sizes="100vw" className="object-cover object-[70%_30%]" />
          <div className="absolute inset-0 bg-navy/20" />
          <div className="relative mx-auto max-w-[1170px] px-4 py-16">
            <Reveal from="left" className="max-w-xl">
              <Testimonials />
            </Reveal>
          </div>
        </section>

        <section aria-label="Partners (sample logos)" className="overflow-hidden py-12">
          <div className="marquee flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex">
                {[...partners, ...partners].map((name, i) => (
                  <li key={i} className="w-52 text-center font-display text-2xl font-bold text-slate-400 transition-colors hover:text-navy">{name}</li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        <section id="estimate" className="overflow-hidden bg-navy px-4 py-20">
          <div className="mx-auto grid max-w-[1138px] items-center gap-12 lg:grid-cols-2">
            <Reveal from="left">
              <Title light>Instant price estimate</Title>
              <p className="mt-5 max-w-md text-white/70">
                Pick a transport mode, then enter the weight and distance. The estimated cost updates as you type.
              </p>
            </Reveal>
            <Reveal from="right">
              <Estimator />
            </Reveal>
          </div>
        </section>

        <section id="quote" className="bg-mist px-4">
          <div className="mx-auto grid max-w-[1138px] lg:grid-cols-[45%_55%]">
            <Reveal from="left" className="py-16 lg:pr-12">
              <Title>What makes us special?</Title>
              <p className="mt-3">One team for planning, packing, transport and storage, with a single point of contact.</p>
              <ul className="mt-8 grid gap-8 sm:grid-cols-2">
                {special.map((s) => (
                  <li key={s.label} className="group flex items-center gap-5">
                    <Icon name={s.icon} className="size-16 text-brand transition duration-300 group-hover:-translate-y-1.5 group-hover:text-navy" stroke={0.9} />
                    <span className="max-w-28 font-display text-xs font-semibold uppercase leading-snug text-navy">{s.label}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <div className="-mx-4 bg-navy px-6 py-16 sm:px-9 lg:mx-0">
              <Reveal>
                <Title light>Request a free quote</Title>
                <QuoteForm />
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-navy text-white/80">
        <Offices />
        <div className="mx-auto max-w-[1170px] px-4 pt-14 text-xs">
          <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Logo />
              <p className="mt-5">Every day is a new day for us, and we work hard to keep our customers satisfied.</p>
              <h2 className="mb-3 mt-7 font-display text-sm font-bold uppercase text-white/60">Newsletter signup</h2>
              <Newsletter />
            </div>
            <nav aria-label="Useful links">
              <h2 className="mb-5 font-display text-sm font-bold uppercase text-white/60">Useful links</h2>
              <ul className="space-y-3">
                {useful.map((label, i) => (
                  <li key={label}>
                    <a href={usefulLinks[i]} className="group flex gap-3 transition-colors hover:text-brand">
                      <span className="text-white/40 transition-transform group-hover:translate-x-1">›</span>
                      {label}
                    </a>
                  </li>
                ))}
                <li>
                  <button type="button" popoverTarget="track" className="group flex cursor-pointer gap-3 transition-colors hover:text-brand">
                    <span className="text-white/40 transition-transform group-hover:translate-x-1">›</span>
                    Track your shipment
                  </button>
                </li>
              </ul>
            </nav>
            <address className="space-y-4 not-italic">
              <h2 className="font-display text-sm font-bold uppercase text-white/60">Get in touch</h2>
              <p className="flex gap-3"><Icon name="pin" /> {offices[0].address}</p>
              <p className="flex gap-3"><Icon name="phone" /> CALL US: {company.phone}</p>
              <p className="flex gap-3">
                <Icon name="mail" />
                <a href={`mailto:${company.email}`} className="text-brand hover:underline">{company.email}</a>
              </p>
              <p className="flex gap-3"><Icon name="clock" /> {company.hours}</p>
            </address>
            <div>
              <h2 className="mb-5 font-display text-sm font-bold uppercase text-white/60">Latest updates</h2>
              <ul className="space-y-4">
                <li className="border-l-2 border-brand pl-4">Daily road departures now open for booking.</li>
                <li className="border-l-2 border-brand pl-4">Shared container space available for exporters.</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/20 py-6">
            <p>Copyright © 2026 SwiftHaul. Demo site with sample content.</p>
            {/* Replace # with your profile links */}
            <ul className="flex gap-2">
              {[["Facebook", "f"], ["X", "𝕏"], ["Instagram", "ig"], ["YouTube", "▶"], ["LinkedIn", "in"]].map(([name, mark]) => (
                <li key={name}>
                  <a href="#" aria-label={name} className="grid size-7 place-items-center rounded-full bg-white/30 font-bold text-navy transition hover:-translate-y-1 hover:bg-brand">
                    {mark}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>

      <div id="track" popover="auto" className="modal p-7 sm:p-10">
        <button type="button" popoverTarget="track" popoverTargetAction="hide" aria-label="Close" className="absolute right-3 top-3 cursor-pointer p-2 text-navy">
          <Icon name="close" className="size-5" />
        </button>
        <Title>Track your shipment</Title>
        <Tracking />
      </div>

      <div id="film" popover="auto" className="modal">
        <div className="relative aspect-[12/7]">
          <Scene kind="road" />
          <button type="button" popoverTarget="film" popoverTargetAction="hide" aria-label="Close" className="absolute right-3 top-3 cursor-pointer rounded-full bg-black/50 p-2 text-white">
            <Icon name="close" className="size-5" />
          </button>
        </div>
      </div>
    </>
  );
}
