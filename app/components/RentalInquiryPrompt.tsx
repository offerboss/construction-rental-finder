import { ArrowRight } from "lucide-react";
import type { InquiryPlacement } from "../lib/rental-inquiry";
import RentalInquiryLink from "./RentalInquiryLink";

type RentalInquiryPromptProps = {
  placement: InquiryPlacement;
  text: string;
  className?: string;
};

/** Slim inline prompt for the renter survey. Sits beside listings, never in place of their contact details. */
export default function RentalInquiryPrompt({ placement, text, className = "mt-6" }: RentalInquiryPromptProps) {
  return (
    <div
      className={`flex flex-col gap-4 rounded-md border border-navy/10 border-l-4 border-l-yellow bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:gap-8 ${className}`}
    >
      <p className="leading-relaxed text-ink/85">{text}</p>
      <RentalInquiryLink
        placement={placement}
        className="inline-flex shrink-0 items-center gap-2 self-start rounded-sm bg-navy px-5 py-2.5 font-heading text-sm font-bold text-white transition-colors hover:bg-navy-deep sm:self-auto"
      >
        Request Rental Options
        <ArrowRight aria-hidden className="size-4" />
      </RentalInquiryLink>
    </div>
  );
}
