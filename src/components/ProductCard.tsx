import Image from "next/image";
import { categoryMeta, type Product } from "@/lib/data";

const badgeStyles = {
  new:        "bg-bakery-sage text-white",
  bestseller: "bg-bakery-rose text-white",
  limited:    "bg-bakery-gold text-bakery-ink",
};

const badgeLabels = {
  new:        "New",
  bestseller: "Best Seller",
  limited:    "Limited",
};

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const primaryCategory = product.category[0];
  const categoryLabel =
    categoryMeta.find((category) => category.id === primaryCategory)?.label ??
    primaryCategory;

  return (
    <article className="group relative flex items-center gap-4 border-b border-bakery-line py-5">

      {product.image && <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-bakery-cream sm:h-20 sm:w-20">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="80px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-md px-3 py-1 font-sub text-[0.62rem] font-extrabold uppercase tracking-wide ${badgeStyles[product.badge]}`}
          >
            {badgeLabels[product.badge]}
          </span>
        )}
      </div>}

      <div className="flex-1">
        <p className="mb-1 font-sub text-xs font-bold uppercase tracking-widest text-bakery-subtle">
          {categoryLabel}
        </p>
        <h3 className="font-heading text-base font-black leading-snug text-bakery-ink sm:text-lg">
          {product.name}
        </h3>
        {product.description && (
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-bakery-muted">
            {product.description}
          </p>
        )}
      </div>
        <p className="ml-auto font-sub text-base font-extrabold text-bakery-berry">
          ${product.price.toFixed(2)}
        </p>
    </article>
  );
}
