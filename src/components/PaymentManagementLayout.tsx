import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import ContactCta from "@/components/ContactCta";
import type { Service } from "@/data/services";
import type { FaqGroup, Rich } from "@/data/payment-management";
import { siteConfig } from "@/data/site-config";
import { CONTACT_FORM_ID } from "@/lib/cta";
import { telHref } from "@/lib/phone";

/**
 * Shared chrome for the Payment Management pages: the standard service page layout
 * (hero, content column, sidebar form) with the pack's copy in place of the template sections.
 */

export function PaymentHero({
  crumbs,
  eyebrow,
  h1,
}: {
  crumbs: { name: string; path?: string }[];
  eyebrow: string;
  h1: React.ReactNode;
}) {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
      <div className="absolute top-20 right-20 w-72 h-72 bg-[var(--color-brand-blue)]/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-[var(--color-brand-navy)]/15 rounded-full blur-3xl"></div>

      <div className="container-site relative z-10">
        <nav className="mb-8 text-sm">
          <ol className="flex flex-wrap items-center gap-2 !text-white/80">
            {crumbs.map((crumb, i) => (
              <li key={crumb.name} className="flex items-center gap-2">
                {i > 0 && <span className="!text-white/80">/</span>}
                {crumb.path ? (
                  <Link href={crumb.path} className="!text-white/80 hover:!text-white transition-colors">{crumb.name}</Link>
                ) : (
                  <span className="!text-white font-medium">{crumb.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl">
          <span className="inline-block !text-white font-semibold text-sm tracking-wide uppercase mb-4">{eyebrow}</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold !text-white mb-6">{h1}</h1>
          <div className="flex flex-col sm:flex-row gap-4">
            <ContactCta className="inline-flex items-center justify-center px-8 py-4 bg-[var(--color-brand-blue)] text-white rounded-full font-semibold hover:bg-[var(--color-blue-dark)] transition-colors shadow-lg" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function PaymentBody({
  children,
  formLabel,
  related,
}: {
  children: React.ReactNode;
  formLabel: string;
  related: { name: string; path: string }[];
}) {
  return (
    <>
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">{children}</div>

            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-8">
                <div id={CONTACT_FORM_ID} className="bg-white rounded-3xl shadow-soft border border-gray-100 p-6 lg:p-8 scroll-mt-28">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Get Started Today</h3>
                  <p className="text-gray-600 mb-6">
                    Schedule your free 15-minute consultation to discuss your payment management needs.
                  </p>
                  <ContactForm variant="default" prefilledService={formLabel} />
                </div>

                <div className="bg-slate-50 rounded-3xl p-6 lg:p-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Related Services</h3>
                  <div className="space-y-3">
                    {related.map((r) => (
                      <Link
                        key={r.path}
                        href={r.path}
                        className="flex items-center gap-2 text-[var(--color-brand-blue)] hover:text-blue-700 font-medium transition-colors"
                      >
                        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        {r.name}
                      </Link>
                    ))}
                  </div>
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <Link href="/services" className="text-sm font-semibold text-gray-700 hover:text-[var(--color-brand-blue)] transition-colors">
                      View All Services
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Spacer */}
      <div className="h-20 lg:hidden" />
    </>
  );
}

export function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">{heading}</h2>
      <div className="space-y-4 text-gray-600 text-lg leading-relaxed">{children}</div>
    </section>
  );
}

export function InlineLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-[var(--color-brand-blue)] font-medium underline underline-offset-2 hover:text-[var(--color-brand-navy)]">
      {children}
    </Link>
  );
}

/** The firm phone number as a tel: link. */
export function Phone() {
  const href = telHref(siteConfig.phone);
  return href ? <InlineLink href={href}>{siteConfig.phone}</InlineLink> : <>{siteConfig.phone}</>;
}

/** A "Read next" line under a section, used for the internal links in the pack's linking map. */
export function SeeAlso({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <p className="!mt-6 flex items-center gap-2 text-base font-semibold">
      <svg className="w-4 h-4 text-[var(--color-brand-gold)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
      <InlineLink href={href}>{children}</InlineLink>
    </p>
  );
}

export function CheckList({ items }: { items: React.ReactNode[] }) {
  return (
    <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6 lg:p-8">
      <ul className="space-y-4">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-4">
            <div className="w-6 h-6 bg-gradient-to-br from-[var(--color-brand-blue)] to-[var(--color-brand-navy)] rounded-full flex items-center justify-center shrink-0 mt-0.5">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700 text-base">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Numbered items in the style of the standard page's process steps. */
export function NumberedList({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="space-y-4">
      {items.map((item, i) => (
        <li key={i} className="bg-slate-50 rounded-2xl p-6 border border-gray-100 flex items-start gap-5">
          <div className="w-10 h-10 bg-gradient-to-br from-[var(--color-brand-blue)] to-[var(--color-brand-navy)] rounded-xl flex items-center justify-center text-white font-bold shrink-0">
            {i + 1}
          </div>
          <div className="text-gray-700 text-base leading-relaxed">{item}</div>
        </li>
      ))}
    </ol>
  );
}

export function RichText({ paragraph }: { paragraph: Rich }) {
  return (
    <>
      {paragraph.map((part, i) =>
        typeof part === "string" ? (
          part
        ) : "bold" in part ? (
          <strong key={i} className="text-gray-900">{part.bold}</strong>
        ) : (
          <InlineLink key={i} href={part.href}>{part.text}</InlineLink>
        )
      )}
    </>
  );
}

/** Questions as H3 under the FAQ H2; group labels are styled text so no heading level is skipped. */
export function FaqList({ groups }: { groups: FaqGroup[] }) {
  return (
    <div className="space-y-8">
      {groups.map((group, gi) => (
        <div key={group.label ?? gi}>
          {group.label && (
            <p className="mb-6 border-l-4 border-[var(--color-brand-gold)] bg-[var(--color-brand-blue)]/10 px-4 py-2 text-sm font-bold uppercase tracking-wide text-[var(--color-brand-navy)]">
              {group.label}
            </p>
          )}
          <div className="space-y-6">
            {group.items.map((faq) => (
              <div key={faq.question} className="border border-gray-200 rounded-lg px-6 py-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.question}</h3>
                {faq.answer.map((p, i) => (
                  <p key={i} className="text-gray-700 text-base leading-relaxed mt-2 first:mt-0">
                    <RichText paragraph={p} />
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** The closing "Request a Payment Health Audit" block, in the style of the standard page's Why Choose panel. */
export function ClosingCta({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <div className="bg-gradient-to-br from-[var(--color-brand-blue)] to-[var(--color-brand-navy)] rounded-3xl p-8 lg:p-10 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        <div className="relative z-10">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">{heading}</h2>
          <div className="text-white/90 text-lg leading-relaxed [&_a]:!text-white [&_a]:underline">{children}</div>
          <ContactCta className="mt-8 inline-flex items-center justify-center px-8 py-4 bg-[var(--color-brand-gold)] text-white rounded-full font-semibold hover:shadow-lg transition-all" />
        </div>
      </div>
    </section>
  );
}

export function relatedLinks(services: Service[]): { name: string; path: string }[] {
  return services.map((s) => ({ name: s.name, path: `/services/${s.slug}` }));
}
