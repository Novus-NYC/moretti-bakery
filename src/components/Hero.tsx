"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, MapPin, Phone } from "lucide-react";
import { siteInfo } from "@/lib/data";
import BakeryHours from "./BakeryHours";
import Flour from "./Flour";

const slides = [
  ["croissants.webp", "Fresh croissants"],
  ["moretti-storefront.jpg", "Our Forest Ave storefront"],
];

export default function Hero() {
  const [slide, setSlide] = useState(0);
  return (
    <section className="hero">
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
            <a href={`tel:${siteInfo.phone}`} className="glass"><Phone size={16}/> Call us</a>
          </div>
        </div>

      </div>
      <div className="wrap relative grid grid-cols-[1fr_auto] items-center gap-4 border-t border-white/25 py-5">
        <BakeryHours compact />
        <Link className="col-start-1 flex items-center gap-2 text-sm hover:underline" href="/contact">
          <MapPin className="shrink-0" size={17}/>{siteInfo.location}
        </Link>
        <div className="col-start-2 row-start-2 flex items-center gap-2 lg:row-span-2 lg:row-start-1">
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
