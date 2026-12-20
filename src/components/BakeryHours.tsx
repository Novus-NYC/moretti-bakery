import { siteInfo } from "@/lib/data";

export default function BakeryHours({ compact = false }: { compact?: boolean }) {
  return (
    <dl aria-label="Bakery hours" className={compact
      ? "grid gap-1 text-sm lg:flex lg:gap-8 xl:gap-14"
      : "grid gap-4 text-sm"}>
      {siteInfo.hours.map(({ days, time }) => (
        <div key={days} className={compact
          ? "grid grid-cols-[8rem_1fr] gap-1 lg:block lg:max-w-[17rem]"
          : "border-b border-white/25 pb-3"}>
          <dt className="font-semibold text-bakery-goldLight">{days}</dt>
          <dd className="text-white/95">{time}</dd>
        </div>
      ))}
    </dl>
  );
}
