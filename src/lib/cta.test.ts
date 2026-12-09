import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { contactCtaHref, contactCtaLabel, CONTACT_CTA_LABEL } from "./cta";

describe("contactCtaHref", () => {
  it("scrolls in place on the contact page", () => {
    expect(contactCtaHref("/contact")).toBe("#contact-form");
  });
  it("goes to the form from anywhere else", () => {
    expect(contactCtaHref("/")).toBe("/contact#contact-form");
    expect(contactCtaHref(null)).toBe("/contact#contact-form");
  });
  it("label is Book a 15-Min Call", () => {
    expect(CONTACT_CTA_LABEL).toBe("Book a 15-Min Call");
    expect(contactCtaLabel("/services/bookkeeping-and-reconciliation")).toBe("Book a 15-Min Call");
    expect(contactCtaLabel(null)).toBe("Book a 15-Min Call");
  });
  it("Payment Management pages ask for the audit and use the form on the page", () => {
    ["/services/merchant-account-management", "/services/merchant-account-management/stripe-account-closed"].forEach((p) => {
      expect(contactCtaLabel(p)).toBe("Request a Payment Health Audit");
      expect(contactCtaHref(p)).toBe("#contact-form");
    });
    expect(contactCtaLabel("/services/merchant-account-management-other")).toBe("Book a 15-Min Call");
  });
});

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

// "Book a 15" is banned here too: the label lives only in cta.ts, rendered through <ContactCta>.
describe("no legacy CTA labels in public UI", () => {
  const banned = /Connect Today|Book a call|Book An Intro|Book a 15|Free Consultation|Schedule a Consultation/i;
  const files = [...walk("src/components"), ...walk("src/app/(public)")]
    .filter((f) => f.endsWith(".tsx") && !f.includes("/portal/"));

  it.each(files)("%s", (f) => {
    expect(readFileSync(f, "utf8")).not.toMatch(banned);
  });
});
