"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { recordInquirySource, RENTAL_INQUIRY_PATH, type InquiryPlacement } from "../lib/rental-inquiry";

type RentalInquiryLinkProps = {
  placement: InquiryPlacement;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
};

/** Link to the renter survey that records which page and CTA sent the visitor. */
export default function RentalInquiryLink({ placement, className, onClick, children }: RentalInquiryLinkProps) {
  const pathname = usePathname();
  const record = () => recordInquirySource(pathname, placement);

  return (
    <Link
      href={RENTAL_INQUIRY_PATH}
      className={className}
      onClick={() => {
        record();
        onClick?.();
      }}
      // Middle click, and "open in new tab" from the context menu
      onAuxClick={record}
      onContextMenu={record}
    >
      {children}
    </Link>
  );
}
