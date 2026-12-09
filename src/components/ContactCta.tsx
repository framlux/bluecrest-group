"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { contactCtaHref, contactCtaLabel } from "@/lib/cta";

export default function ContactCta({
  className,
  onClick,
  icon,
  label,
}: {
  className?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  /**
   * Only for the documented exceptions (About and case study pages read "Contact Us").
   * Without it, the label comes from contactCtaLabel() in cta.ts.
   */
  label?: string;
}) {
  const pathname = usePathname();
  return (
    <Link href={contactCtaHref(pathname)} className={className} onClick={onClick}>
      {icon}
      {label ?? contactCtaLabel(pathname)}
    </Link>
  );
}
