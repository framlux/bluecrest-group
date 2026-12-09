/** Every main call-to-action button (Developer Update List items 13 and 22). */
export const CONTACT_CTA_LABEL = "Book a 15-Min Call";
export const CONTACT_FORM_ID = "contact-form";

/** The Payment Management pages use their own label and send buttons to the form on the page. */
export const PAYMENT_CTA_LABEL = "Request a Payment Health Audit";
export const PAYMENT_HUB_PATH = "/services/merchant-account-management";

export function isPaymentPage(pathname: string | null): boolean {
  return pathname === PAYMENT_HUB_PATH || Boolean(pathname?.startsWith(`${PAYMENT_HUB_PATH}/`));
}

export function contactCtaLabel(pathname: string | null): string {
  return isPaymentPage(pathname) ? PAYMENT_CTA_LABEL : CONTACT_CTA_LABEL;
}

/** On /contact and the Payment Management pages, scroll to the form on the page instead of leaving it (T16). */
export function contactCtaHref(pathname: string | null): string {
  return pathname === "/contact" || isPaymentPage(pathname) ? `#${CONTACT_FORM_ID}` : `/contact#${CONTACT_FORM_ID}`;
}
