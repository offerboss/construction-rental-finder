import { ArrowRight, Info } from "lucide-react";
import Link from "next/link";
import CtaBanner from "../components/CtaBanner";
import PageHeader from "../components/PageHeader";
import RentalInquiryPrompt from "../components/RentalInquiryPrompt";
import SectionHeading from "../components/SectionHeading";
import RegionAccordions from "../components/providers/RegionAccordions";
import { equipmentCategories } from "../lib/categories";
import { states } from "../lib/locations";
import { featuredCtaLabel, forRentalCompaniesLink } from "../lib/navigation";
import { groupProvidersByRegion, providerCountByState, providers } from "../lib/provider-directory";
import type { StateSlug } from "../lib/regions";
import { pageMetadata } from "../lib/seo";

const directoryStates = [...states].sort((a, b) => a.name.localeCompare(b.name)).map((state) => {
  const stateSlug = state.slug as StateSlug;
  return {
    state,
    stateSlug,
    total: providerCountByState(stateSlug),
    regionCount: groupProvidersByRegion(stateSlug).filter((group) => group.providers.length > 0).length,
  };
});

const stateNames = new Intl.ListFormat("en-US", { type: "conjunction" }).format(
  directoryStates.map(({ state }) => state.name),
);

export const metadata = pageMetadata({
  title: "Construction Equipment Rental Providers by State",
  description: `Browse ${providers.length} construction equipment rental companies by state in ${stateNames}, with phone numbers, websites and equipment categories.`,
  path: "/providers",
});

export default function ProvidersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Provider Directory"
        title="Browse Construction Equipment Rental Providers"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Providers", href: "/providers" },
        ]}
      >
        <p>
          Find construction equipment rental companies by state. Choose your location to explore
          available providers, equipment categories, and contact information.
        </p>
      </PageHeader>

      <section aria-labelledby="states-nav-heading" className="bg-sand py-10 sm:py-12">
        <div className="container-page">
          <SectionHeading id="states-nav-heading" eyebrow="Browse by State" title="Choose Your State" />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {directoryStates.map(({ state, total, regionCount }) => (
              <li key={state.slug}>
                <Link
                  href={`/locations/${state.slug}#providers`}
                  className="group flex h-full items-center justify-between gap-4 rounded-md border border-navy/10 bg-white px-5 py-4 shadow-sm transition hover:border-navy/25 hover:shadow-md"
                >
                  <span>
                    <span className="block font-heading text-lg font-extrabold text-navy">{state.name}</span>
                    <span className="mt-0.5 block text-sm text-steel">
                      {total} companies · {regionCount} regions
                    </span>
                  </span>
                  <ArrowRight aria-hidden className="size-5 shrink-0 text-steel transition group-hover:translate-x-0.5 group-hover:text-navy" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex max-w-3xl gap-2.5 text-sm leading-relaxed text-ink/75">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-steel" />
            Listings are compiled from public business information. Confirm equipment availability,
            rates, delivery and operator requirements directly with each company.
          </p>
          <RentalInquiryPrompt
            placement="directory_general_cta"
            text="Would you rather not call around? Send one request with your equipment, jobsite and dates."
          />
        </div>
      </section>

      {directoryStates.map(({ state, stateSlug, total, regionCount }, index) => (
        <section
          key={state.slug}
          id={state.slug}
          aria-labelledby={`${state.slug}-providers-heading`}
          className={`scroll-mt-24 py-14 sm:py-16 ${index % 2 === 0 ? "bg-white" : "bg-sand"}`}
        >
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                id={`${state.slug}-providers-heading`}
                eyebrow={state.name}
                title={`${state.name} Construction Equipment Rental Companies`}
              />
              <Link
                href={`/locations/${state.slug}`}
                className="inline-flex items-center gap-2 font-heading text-sm font-bold text-navy hover:underline"
              >
                {`${state.name} equipment rental guide`}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
            <p className="mt-4 max-w-3xl leading-relaxed text-ink/80">
              {total} companies across {regionCount} regions. Expand a region to see its listings.
            </p>
            <div className="mt-8">
              <RegionAccordions stateSlug={stateSlug} />
            </div>
          </div>
        </section>
      ))}

      <section aria-labelledby="provider-equipment-heading" className="border-t border-navy/10 bg-white py-14 sm:py-16">
        <div className="container-page">
          <SectionHeading id="provider-equipment-heading" eyebrow="Browse Equipment" title="Know What You Need?" />
          <ul className="mt-8 flex flex-wrap gap-2">
            {equipmentCategories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/equipment/${category.slug}`}
                  className="inline-flex rounded-sm border border-navy/15 px-4 py-2 font-heading text-sm font-bold text-navy transition-colors hover:border-navy hover:bg-yellow"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner
        title="Run a Construction Rental Company?"
        text="Apply for featured placement to reach customers searching for construction rentals in the markets you serve."
        buttonLabel={featuredCtaLabel}
        buttonHref={forRentalCompaniesLink.href}
      />
    </>
  );
}
