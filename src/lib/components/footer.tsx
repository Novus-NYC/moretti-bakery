import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Navigation } from "lucide-react";
import { navLinks, siteInfo } from "@/lib/data";
import BakeryHours from "@/components/BakeryHours";
import SocialIcon from "@/components/SocialIcon";

export default function Footer() {
  const address = encodeURIComponent(siteInfo.location);
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${address}`;
  return (
    <footer className="border-t border-white/10 bg-bakery-berry text-white/70">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1fr_0.85fr_1.15fr]">
          <div className="max-w-xl">
            <Link
              href="/"
              className="inline-flex items-center gap-4"
              aria-label="Moretti Bakery home"
            >
              <Image
                src="/images/logo.png"
                alt=""
                width={52}
                height={52}
                className="h-12 w-12 flex-shrink-0 brightness-0 invert"
              />
              <span className="script text-white">
                {siteInfo.name}
              </span>
            </Link>
            <p className="mt-5 font-body text-sm italic leading-7 text-white/65">
              Family recipes, Dream Cakes, cookies, cupcakes, and neighborhood
              sweetness from Forest Ave.
            </p>
            <div className="mt-6 grid gap-3 font-sub text-base font-medium text-white/90">
              <a
                href={`tel:${siteInfo.phone}`}
                className="inline-flex items-center gap-2 transition hover:text-bakery-goldLight"
              >
                <Phone size={16} />
                {siteInfo.phone}
              </a>
              <a href={directions} className="inline-flex items-center gap-2 hover:underline">
                <MapPin className="shrink-0" size={16} />
                {siteInfo.location}
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {siteInfo.social.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${siteInfo.name} on ${social.platform}`}
                  className="inline-flex items-center gap-2 text-white hover:text-bakery-goldLight"
                >
                  <SocialIcon platform={social.platform} className="h-5 w-5" />
                  {social.platform}
                </a>
              ))}
            </div>

          </div>
          <section>
            <h2 className="font-heading text-2xl text-white mb-5">Bakery hours</h2>
            <BakeryHours />
          </section>
          <section className="md:col-span-2 lg:col-span-1">
            <h2 className="font-heading text-2xl text-white mb-5">Find us on Forest Ave</h2>
            <iframe
              title="Moretti Bakery on Google Maps"
              src={`https://www.google.com/maps?q=${address}&z=16&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-48 w-full rounded-lg border border-white/30"
              allowFullScreen
            />
            <a href={directions} className="mt-4 inline-flex items-center gap-2 font-semibold text-white hover:underline">
              <Navigation size={16} /> Get directions
            </a>
          </section>
        </div>

        <nav className="mt-8" aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-sub text-base font-bold uppercase text-white/85 transition hover:text-bakery-goldLight"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
        </nav>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 font-sub text-sm font-semibold text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteInfo.name}. All rights reserved.</p>
          <a href="https://novusnyc.org" className="text-white/85 transition hover:text-bakery-goldLight">Made by Novus</a>
        </div>
      </div>
    </footer>
  );
}
