import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { filterProviders } from "../lib/provider-directory";
import type { RegionPage } from "../lib/region-pages";
import { getRegion } from "../lib/regions";

/** Cards linking to regional landing pages. */
export default function RegionCards({ pages }: { pages: RegionPage[] }) {
  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2">
      {pages.map((page) => {
        const name = getRegion(page.slug)!.name;
        return (
          <li key={page.slug}>
            <Link
              href={`/locations/${page.stateSlug}/${page.slug}`}
              className="group flex h-full flex-col rounded-md border border-navy/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-navy/25 hover:shadow-md sm:p-6"
            >
              <h3 className="flex items-center gap-2 font-heading text-xl font-extrabold text-navy">
                <MapPin aria-hidden className="size-5 shrink-0 text-yellow-dark" />
                {name}
              </h3>
              <p className="mt-2 flex-1 leading-relaxed text-ink/75">{page.shortDescription}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-navy group-hover:underline">
                {`Compare ${filterProviders({ region: page.slug }).length} listings in ${name}`}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
