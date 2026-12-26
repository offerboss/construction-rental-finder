import { ArrowRight } from "lucide-react";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import RentalSurvey from "../components/RentalSurvey";
import SectionHeading from "../components/SectionHeading";
import { RENTAL_INQUIRY_PATH } from "../lib/rental-inquiry";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: "Request Construction Equipment Rental Options",
  description:
    "Tell us what construction equipment you need, where the jobsite is and when you need it. Request rental options in Arizona, Colorado, Oklahoma, Texas, Utah and Wyoming.",
  path: RENTAL_INQUIRY_PATH,
});

const details = [
  "The type of equipment you need",
  "Your jobsite's city and state, or ZIP code",
  "Roughly when you need it and for how long",
  "A name, email and phone number for replies",
];

const browseLinks = [
  { label: "Rental companies by region", href: "/providers" },
  { label: "Equipment types", href: "/equipment" },
  { label: "States and cities", href: "/locations" },
];

export default function FindRentalsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Find Rentals"
        title="Tell Us What Equipment You Need"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Find Rentals", href: RENTAL_INQUIRY_PATH },
        ]}
      >
        <p>
          Answer a few short questions about your project to request rental options for your
          jobsite.
        </p>
      </PageHeader>

      <section aria-labelledby="request-heading" className="bg-sand py-10 sm:py-14 lg:py-16">
        <div className="container-page grid items-start gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
          <div>
            <h2 id="request-heading" className="sr-only">
              Rental request form
            </h2>
            <div className="overflow-hidden rounded-md border border-navy/10 bg-white p-2 shadow-sm sm:p-3">
              <RentalSurvey />
            </div>
            <noscript>
              <p className="mt-4 text-ink/80">
                The request form needs JavaScript. You can still contact rental companies directly
                from the provider directory.
              </p>
            </noscript>
            <p className="mt-4 text-sm leading-relaxed text-ink/75">
              Rental companies set their own availability and pricing, so confirm both with them
              directly. See our{" "}
              <Link href="/privacy" className="font-semibold text-navy underline">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/terms" className="font-semibold text-navy underline">
                Terms
              </Link>
              .
            </p>
          </div>

          <div>
            <SectionHeading id="details-heading" eyebrow="Before You Start" title="What We'll Ask" />
            <ul className="mt-6 space-y-3">
              {details.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-ink/85">
                  <span aria-hidden className="mt-2.5 size-2 shrink-0 bg-yellow" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-md border border-navy/10 bg-white p-5 sm:p-6">
              <h3 className="font-heading font-bold text-navy">Prefer to call a company yourself?</h3>
              <p className="mt-1 leading-relaxed text-ink/75">
                Our listings show each company&apos;s contact details and equipment types.
              </p>
              <ul className="mt-4 space-y-2.5">
                {browseLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-flex items-center gap-2 font-heading text-sm font-bold text-navy hover:underline">
                      {link.label}
                      <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
