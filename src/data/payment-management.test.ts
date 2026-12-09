import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { faqSchemaItems, hubFaqs, hubPage, hubServiceSchema, plainText, stripeFaqs, stripePage } from "./payment-management";
import { buildMetadata } from "@/lib/metadata";

describe("Payment Management pages (Josh's page pack, Dec 2026)", () => {
  it("hub FAQs are two groups of six, in the pack's order", () => {
    expect(hubFaqs.map((g) => [g.label, g.items.length])).toEqual([
      ["If your account is closed, held, or at risk", 6],
      ["About the service", 6],
    ]);
    expect(stripeFaqs.flatMap((g) => g.items)).toHaveLength(6);
  });

  it("FAQ schema uses the visible answer text", () => {
    const items = faqSchemaItems(hubFaqs);
    expect(items).toHaveLength(12);
    expect(items[0].answer).toContain("See the page on what to do when a Stripe account is closed for the first steps to take.");
    expect(items[3].answer).toMatch(/visible weeks earlier\. How BlueCrest helps: Continuous monitoring/);
    items.forEach((i) => expect(i.answer).not.toMatch(/\s{2}|\[object/));
  });

  it("plainText joins bold and link text", () => {
    expect(plainText([["a ", { bold: "b" }, " ", { text: "c", href: "/x" }], ["d"]])).toBe("a b c d");
  });

  it.each([hubPage, stripePage])("$path uses the pack's title and description with a no-slash canonical", (page) => {
    const m = buildMetadata({ title: page.title, description: page.description, path: page.path });
    expect(page.path.endsWith("/")).toBe(false);
    expect(m.alternates?.canonical).toBe(page.path);
    expect(m.description).toBe(page.description);
    expect(m.robots).toBeUndefined();
  });

  it("Service schema points at the canonical URL", () => {
    expect(hubServiceSchema("https://bluecrest-group.com/services/merchant-account-management").url).toBe(
      "https://bluecrest-group.com/services/merchant-account-management"
    );
  });

  it("llms.txt lists both pages without trailing slashes", () => {
    const txt = readFileSync("public/llms.txt", "utf8");
    expect(txt).toContain("https://bluecrest-group.com/services/merchant-account-management\n");
    expect(txt).toContain("https://bluecrest-group.com/services/merchant-account-management/stripe-account-closed\n");
  });
});
