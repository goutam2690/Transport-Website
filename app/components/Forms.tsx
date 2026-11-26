"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./icons";

export function QuoteForm() {
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Demo only: send the form data to your email service or CRM here.
    e.currentTarget.reset();
    setSent(true);
  }

  const input = (name: string, label: string, type = "text") => (
    <input name={name} type={type} min={type === "number" ? 1 : undefined} required aria-label={label} placeholder={label} className="field" />
  );

  const choose = (name: string, label: string, options: string[]) => (
    <select name={name} required aria-label={label} defaultValue="" className="field h-[2.75rem] cursor-pointer invalid:text-slate-400">
      <option value="" disabled>{label}</option>
      {options.map((o) => (
        <option key={o} className="text-navy">{o}</option>
      ))}
    </select>
  );

  return (
    <form onSubmit={submit} onChange={() => setSent(false)} className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
      <div className="flex flex-col gap-5 sm:gap-8">
        {choose("freight", "Freight Type", ["Road freight", "Air freight", "Sea freight", "Warehousing"])}
        {input("from", "City of departure")}
        {input("to", "Delivery city")}
        {choose("incoterms", "Incoterms", ["EXW", "FCA", "FOB", "CIF", "DAP", "DDP"])}
        {input("weight", "Total gross weight (KG)", "number")}
      </div>
      <div className="flex flex-col gap-5 sm:gap-8">
        {input("dimension", "Dimension")}
        {input("email", "Email", "email")}
        <textarea name="message" aria-label="Message" placeholder="Message" rows={4} className="field resize-y" />
        <button type="submit" className="btn text-white hover:bg-brand">
          Submit <Icon name="arrow" />
        </button>
        <p aria-live="polite" className="text-xs text-white/70">
          {sent ? "Thank you! This is a demo, so nothing was sent." : ""}
        </p>
      </div>
    </form>
  );
}

export function Newsletter() {
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.currentTarget.reset();
        setDone(true);
      }}
    >
      <div className="flex bg-white">
        <input type="email" required aria-label="Your email" placeholder="Enter Your E-mail" onChange={() => setDone(false)} className="field border-0" />
        <button type="submit" aria-label="Subscribe" className="cursor-pointer px-4 text-brand-dark transition hover:translate-x-1">
          <Icon name="arrow" />
        </button>
      </div>
      <p aria-live="polite" className="mt-2 text-xs">{done ? "Demo only: no email was saved." : ""}</p>
    </form>
  );
}

const stages = ["Booked", "Picked up", "In transit", "Out for delivery", "Delivered"];

export function Tracking() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<{ code: string; stage: number } | null>(null);
  const [error, setError] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    const clean = code.trim().toUpperCase();
    if (!/^SH\d{6}$/.test(clean)) {
      setResult(null);
      setError("Enter an ID like SH123456 (SH followed by 6 digits).");
      return;
    }
    setError("");
    // Demo only: the stage is derived from the digits. Replace with a real API call.
    const sum = [...clean.slice(2)].reduce((a, d) => a + Number(d), 0);
    setResult({ code: clean, stage: sum % stages.length });
  }

  return (
    <>
      <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input value={code} onChange={(e) => setCode(e.target.value)} aria-label="Tracking ID" placeholder="Tracking ID, e.g. SH123456" autoComplete="off" className="field flex-1" />
        <button type="submit" className="btn bg-brand text-white">
          Track <Icon name="arrow" />
        </button>
      </form>
      <p className="mt-3 text-xs text-slate-500">Demo tracking: results are sample data.</p>
      <div aria-live="polite">
        {error && <p className="mt-4 font-semibold text-red-600">{error}</p>}
        {result && (
          <div key={result.code} className="rise mt-6">
            <p>Shipment <strong>{result.code}</strong>: <strong className="text-brand-dark">{stages[result.stage]}</strong></p>
            <div className="mt-4 h-1.5 bg-slate-200">
              <div className="fill h-full bg-brand" style={{ width: `${(result.stage / (stages.length - 1)) * 100}%`, animationDuration: "1s" }} />
            </div>
            <ol className="mt-4 grid grid-cols-5 gap-1 text-center text-xs font-semibold">
              {stages.map((s, i) => (
                <li key={s} className={i <= result.stage ? "text-navy" : "text-slate-400"}>
                  <span className={`mx-auto mb-2 grid size-8 place-items-center rounded-full ${i <= result.stage ? "bg-brand text-white" : "bg-slate-200"}`}>
                    {i <= result.stage ? "✓" : i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </>
  );
}
