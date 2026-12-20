import Flour from "./Flour";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categoryMeta, getProductsByCategory } from "@/lib/data";

export default function FeaturedCategories() {
  return (
    <section className="relative py-10 md:py-14">
      <Flour layers />
      <div className="wrap relative grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
        <div>
          <p className="section-kicker mb-4 text-bakery-rose">Baked daily</p>
          <h2 className="font-heading text-5xl md:text-6xl">Cakes, cookies, pastries, and <em className="text-bakery-berry">celebration sweets</em></h2>
          <Link href="/menu" className="btn-line mt-6">View all items <ArrowUpRight size={18}/></Link>
        </div>
        <div className="border-t border-bakery-line">
          {categoryMeta.map(cat => {
            const count = getProductsByCategory(cat.id).length;
            return (
              <Link key={cat.id} href={`/menu?category=${cat.id}`}
                className="group flex min-h-11 items-center gap-3 border-b border-bakery-line py-2 transition-all hover:pl-3 hover:text-bakery-rose">
                <span className="font-heading text-xl sm:text-3xl">{cat.label}</span>
                <span className="ml-auto text-xs text-bakery-muted">{count ? count + (count === 1 ? " item" : " items") : "Inquire"}</span>
                <ArrowUpRight className="transition-transform group-hover:rotate-45" size={20}/>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
