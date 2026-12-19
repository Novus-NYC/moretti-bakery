"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Clock, MapPin, Phone, X } from "lucide-react";
import { siteInfo } from "@/lib/data";
import Flour from "./Flour";

const slides = [
  ["croissants.webp", "Fresh croissants"],
  ["moretti-storefront.jpg", "Our Forest Ave storefront"],
];

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const [hours, setHours] = useState(false);
  return (
    <section className="hero" onKeyDown={e => { if (e.key === "Escape") setHours(false); }}>
      {slides.map(([file, alt], i) => (
        <Image key={file} src={"/images/" + file} alt={alt} fill sizes="100vw"
          priority={i === 0} aria-hidden={slide !== i}
          className={slide === i ? "scene showing" : "scene"} />
      ))}
      <div className="shade" />
      {slide === 0 && <Flour/>}
      <div className="wrap relative">
        <div className="intro">
          <div className="section-kicker flex items-center gap-4 text-bakery-goldLight">
            <span className="h-px w-10 bg-current"/> Staten Island, New York
          </div>
          <h1>Moretti<br/><em>Bakery</em></h1>
          <p className="max-w-md text-lg leading-relaxed text-white/90">
            Family recipes, freshly baked pastries, and our signature Dream Cakes on Forest Avenue.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="primary" href="/menu">Explore menu <ArrowRight size={18}/></Link>
            <button className="glass" aria-expanded={hours} onClick={() => setHours(!hours)}>
              <Clock size={17}/> Hours
            </button>
          </div>
        </div>
        {hours && (
          <div className="schedule">
            <button className="absolute right-4 top-4 p-2" aria-label="Close hours" onClick={() => setHours(false)}><X size={20}/></button>
            <h2 className="font-heading text-3xl mb-5">Bakery hours</h2>
            {siteInfo.hours.map(h => (
              <p className="border-t border-white/20 py-3 text-sm" key={h.days}><strong>{h.days}</strong><br/>{h.time}</p>
            ))}
            <a href={`tel:${siteInfo.phone}`} className="inline-flex gap-2 items-center text-bakery-goldLight"><Phone size={15}/>{siteInfo.phone}</a>
          </div>
        )}
      </div>
      <div className="wrap relative flex items-center justify-between gap-4 border-t border-white/25 py-6">
        <Link className="flex items-center gap-2 text-sm hover:underline" href="/contact">
          <MapPin className="shrink-0" size={17}/>{siteInfo.location}
        </Link>
        <div className="flex items-center gap-2">
          <span aria-live="polite" className="mr-4 hidden text-sm sm:block">{slides[slide][1]}</span>
          {[ArrowLeft, ArrowRight].map((Icon,i) => (
            <button key={i} className="glass circle" aria-label={i ? "Next photo" : "Previous photo"}
              onClick={() => setSlide((slide + (i ? 1 : -1) + slides.length) % slides.length)}>
              <Icon size={18}/>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
