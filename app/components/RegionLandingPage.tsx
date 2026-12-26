import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { equipmentCategories } from "../lib/categories";
import type { State } from "../lib/locations";
import { filterProviders } from "../lib/provider-directory";
import { getRegionFaqs, getRegionPages, getRegionTowns, getVisitingProviders, type RegionPage } from "../lib/region-pages";
import { getRegion } from "../lib/regions";
import CtaBanner from "./CtaBanner";
import FaqSection from "./FaqSection";
import PageHeader from "./PageHeader";
import RegionCards from "./RegionCards";
import RentalInquiryPrompt from "./RentalInquiryPrompt";
import RichText from "./RichText";
import SectionHeading from "./SectionHeading";
import ProviderListing from "./providers/ProviderListing";

/** Landing page for a directory region (see lib/region-pages.ts). */
export default function RegionLandingPage({ page, state }: { page: RegionPage; state: State }) {
  const { name } = getRegion(page.slug)!;
  const towns = getRegionTowns(page.slug);
  const visiting = getVisitingProviders(page.slug);
  const equipment = equipmentCategories.map((category) => ({
    category,
    companies: filterProviders({ region: page.slug, category: category.slug }),
  }));
  const available = equipment.filter(({ companies }) => companies.length > 0);
  const missing = equipment.filter(({ companies }) => companies.length === 0).map(({ category }) => category.name.toLowerCase());
  const otherRegions = getRegionPages(state.slug).filter((other) => other.slug !== page.slug);

  return (
    <>
      <PageHeader
        eyebrow={`${name} Equipment Rentals`}
        title={`Construction Equipment Rentals in ${name}`}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Locations", href: "/locations" },
          { name: state.name, href: `/locations/${state.slug}` },
          { name, href: `/locations/${state.slug}/${page.slug}` },
        ]}
      >
        {page.intro.map((paragraph, index) => (
          <p key={paragraph} className={index > 0 ? "text-base text-white/75" : undefined}>
            {paragraph}
          </p>
        ))}
      </PageHeader>

      <section aria-labelledby="region-providers-heading" className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading id="region-providers-heading" eyebrow="Rental Companies" title={`Equipment Rental Companies in ${name}`} />
          <p className="mt-4 max-w-3xl leading-relaxed text-ink/80">
            Listings are grouped by the town where each company is located and compiled from public
            business information. Confirm availability, rates and delivery directly with the company.
          </p>
          <div className="mt-8 space-y-8">
            {towns.map(({ town, providers }) => (
              <div key={town}>
                <h3 className="font-heading text-xl font-extrabold text-navy">
                  {town}, {state.abbreviation}
                </h3>
                <ul className="mt-3 divide-y divide-navy/10 overflow-hidden rounded-md border border-navy/10 bg-sand/40">
                  {providers.map((provider) => (
                    <li key={provider.id}>
                      <ProviderListing provider={provider} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {visiting.length > 0 && (
            <div className="mt-10">
              <h3 className="font-heading text-xl font-extrabold text-navy">Based Elsewhere, With Service in {name}</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-ink/80">
                These companies are located outside the region but list service in some of its towns.
              </p>
              <ul className="mt-3 divide-y divide-navy/10 overflow-hidden rounded-md border border-navy/10 bg-sand/40">
                {visiting.map(({ provider, towns: served }) => (
                  <li key={provider.id}>
                    <ProviderListing provider={provider} />
                    <p className="-mt-1 px-4 pb-4 text-sm text-ink/80 sm:px-6">Lists service in {served}.</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <RentalInquiryPrompt
            placement="directory_general_cta"
            text={`Would you rather not call around? Send one request for your project in ${name}.`}
            className="mt-8"
          />
        </div>
      </section>

      <section aria-labelledby="region-equipment-heading" className="bg-sand py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading id="region-equipment-heading" eyebrow="By Equipment" title={`What You Can Rent in ${name}`} />
          <p className="mt-4 max-w-3xl leading-relaxed text-ink/80">
            The number of companies located in the region that list each equipment type, and the towns they are in.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {available.map(({ category, companies }) => (
              <li key={category.slug}>
                <Link
                  href={`/equipment/${category.slug}`}
                  className="group flex h-full items-start justify-between gap-4 rounded-md border border-navy/10 bg-white px-5 py-4 shadow-sm transition hover:border-navy/25 hover:shadow-md"
                >
                  <span>
                    <span className="block font-heading font-bold text-navy group-hover:underline">{category.name}</span>
                    <span className="mt-0.5 block text-sm text-steel">{[...new Set(companies.map((company) => company.city))].join(", ")}</span>
                  </span>
                  <span className="shrink-0 text-sm font-bold text-navy">
                    {companies.length} {companies.length === 1 ? "company" : "companies"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {missing.length > 0 && (
            <p className="mt-6 max-w-3xl leading-relaxed text-ink/80">
              No company located here lists {missing.join(" or ")}.{" "}
              <Link href={`/locations/${state.slug}`} className="font-semibold text-navy underline">
                Check other {state.name} regions
              </Link>{" "}
              and ask about delivery.
            </p>
          )}
        </div>
      </section>

      <section aria-labelledby="region-planning-heading" className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <SectionHeading id="region-planning-heading" eyebrow="Planning" title={`Planning a Rental in ${name}`} />
            <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-ink/85">
              {page.context.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <ul className="mt-10 grid gap-4 lg:grid-cols-3">
            {page.considerations.map((item) => (
              <li key={item.title} className="rounded-md border border-navy/10 border-l-4 border-l-yellow bg-white p-5 shadow-sm sm:p-6">
                <h3 className="font-heading text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/80">
                  <RichText text={item.text} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="other-regions-heading" className="bg-sand py-14 sm:py-16">
        <div className="container-page">
          <SectionHeading id="other-regions-heading" eyebrow="Beyond This Region" title={`More ${state.name} Locations`} />
          <div className="mt-5 max-w-3xl space-y-3 leading-relaxed text-ink/85">
            {page.nearby.map((paragraph) => (
              <p key={paragraph}>
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
          {otherRegions.length > 0 && <RegionCards pages={otherRegions} />}
          <Link
            href={`/locations/${state.slug}`}
            className="mt-6 inline-flex items-center gap-2 font-heading text-sm font-bold text-navy hover:underline"
          >
            {`All ${state.name} equipment rentals`}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </section>

      <FaqSection title={`Questions About Renting in ${name}`} faqs={getRegionFaqs(page)} />

      <CtaBanner
        title={`Find Construction Equipment Rentals in ${name}`}
        text="Tell us the equipment, the jobsite and your dates, and request rental options for your project."
        buttonLabel="Request Rental Options"
        inquiryPlacement="region_page_cta"
        secondary={{ label: "Browse equipment types", href: "/equipment" }}
      />
    </>
  );
}
