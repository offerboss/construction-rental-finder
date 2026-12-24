import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { InquiryPlacement } from "../lib/rental-inquiry";
import RentalInquiryLink from "./RentalInquiryLink";

type CtaBannerProps = {
  title: string;
  text?: string;
  buttonLabel: string;
} & (
  | { buttonHref: string; inquiryPlacement?: never; secondary?: never }
  /** Sends the button to the renter survey, with an optional browse link beside it */
  | { inquiryPlacement: InquiryPlacement; secondary?: { label: string; href: string }; buttonHref?: never }
);

const buttonClass =
  "inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-sm bg-yellow px-7 py-3.5 font-heading text-base font-bold text-navy transition-colors hover:bg-yellow-dark lg:self-auto";

export default function CtaBanner({ title, text, buttonLabel, buttonHref, inquiryPlacement, secondary }: CtaBannerProps) {
  const label = (
    <>
      {buttonLabel}
      <ArrowRight aria-hidden className="size-5" />
    </>
  );

  return (
    <section aria-labelledby="cta-banner-heading" className="bg-navy">
      <div aria-hidden className="h-1.5 bg-hazard" />
      <div className="container-page flex flex-col gap-6 py-12 sm:py-14 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-2xl">
          <h2 id="cta-banner-heading" className="font-heading text-2xl leading-tight font-extrabold text-balance text-white sm:text-3xl">
            {title}
          </h2>
          {text && <p className="mt-3 text-lg leading-relaxed text-white/80">{text}</p>}
        </div>
        {inquiryPlacement ? (
          <div className="flex shrink-0 flex-col items-start gap-4 lg:items-center">
            <RentalInquiryLink placement={inquiryPlacement} className={buttonClass}>
              {label}
            </RentalInquiryLink>
            {secondary && (
              <Link href={secondary.href} className="font-heading text-sm font-bold text-white underline-offset-4 hover:underline">
                {secondary.label}
              </Link>
            )}
          </div>
        ) : (
          <Link href={buttonHref!} className={buttonClass}>
            {label}
          </Link>
        )}
      </div>
    </section>
  );
}
