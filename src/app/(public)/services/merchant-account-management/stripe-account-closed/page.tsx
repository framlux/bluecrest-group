import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqPageSchema } from "@/lib/structured-data";
import { getServiceBySlug, serviceFormLabel } from "@/data/services";
import {
  BOOKKEEPING_PATH,
  FORM_HASH,
  HUB_PATH,
  faqSchemaItems,
  hubPage,
  stripeFaqs,
  stripePage,
} from "@/data/payment-management";
import {
  CheckList,
  ClosingCta,
  FaqList,
  InlineLink,
  NumberedList,
  PaymentBody,
  PaymentHero,
  Phone,
  Section,
  relatedLinks,
} from "@/components/PaymentManagementLayout";

export const metadata: Metadata = buildMetadata({
  title: stripePage.title,
  description: stripePage.description,
  path: stripePage.path,
});

const service = getServiceBySlug("merchant-account-management")!;

export default function StripeAccountClosedPage() {
  const schemas = [
    faqPageSchema(faqSchemaItems(stripeFaqs)),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: hubPage.breadcrumb, path: hubPage.path },
      { name: stripePage.breadcrumb, path: stripePage.path },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <PaymentHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: hubPage.breadcrumb, path: hubPage.path },
          { name: stripePage.breadcrumb },
        ]}
        eyebrow={hubPage.breadcrumb}
        h1={
          <>
            Stripe Account Closed? <span className="text-[var(--color-brand-gold)]">What to Do Next</span>
          </>
        }
      />

      <PaymentBody
        formLabel={serviceFormLabel(service)}
        related={[
          { name: service.name, path: hubPage.path },
          ...relatedLinks(service.relatedSlugs.map((s) => getServiceBySlug(s)!)),
        ]}
      >
        <div className="mb-12 space-y-4 text-gray-600 text-lg leading-relaxed">
          <p>
            If Stripe closed your account, the most common reason is simple. Stripe approved your business quickly at signup
            and reviewed it later. Stripe is an aggregator. That means thousands of businesses process under Stripe&apos;s own
            master arrangements, instead of holding merchant accounts of their own. A merchant account is the account that
            lets a business accept credit and debit cards.
          </p>
          <p>
            That model allows instant signup. But review happens after you are already selling. A review can find a
            restricted category, a volume spike, or a rising dispute rate. It can then end the account with little warning.
          </p>
          <p>
            BlueCrest Group helps businesses in this position stabilize payments. First, BlueCrest helps you handle the
            closure correctly. Then BlueCrest places a dedicated merchant account, underwritten for your business alone.
            BlueCrest also sets up backup accounts and health monitoring. So a single closure cannot stop your revenue again.
          </p>
        </div>

        <Section heading="What happened and why it happens">
          <p>An account closure or restriction usually follows one or more of these triggers:</p>
          <CheckList
            items={[
              <>
                <strong className="text-gray-900">Restricted or unsupported category.</strong> The business sells something
                Stripe&apos;s rules limit or prohibit. Sometimes a new product line changed the category after signup.
              </>,
              <>
                <strong className="text-gray-900">Volume spike.</strong> Sales grow much faster than the history Stripe has
                on file. An automated review reads fast growth as risk, even when the growth is legitimate.
              </>,
              <>
                <strong className="text-gray-900">Disputes and chargebacks.</strong> A chargeback is a payment a customer
                disputes through their bank, which then takes the money back. When the share of transactions that turn into
                disputes rises, it signals a problem to the processor. That share is called the chargeback ratio. Visa runs a
                monitoring program called VAMP that flags accounts whose dispute levels get too high.
              </>,
              <>
                <strong className="text-gray-900">Information mismatch.</strong> The website, the application, and the actual
                business activity do not match. For example, product descriptions or delivery timelines on the site may
                differ from what customers experience.
              </>,
            ]}
          />
          <p>
            There is no individual underwriting file at signup. The underwriting file is the set of business documents a
            processor reviews before approving an account. So there is often no person who knows your business to review the
            decision. Appeals exist, and BlueCrest helps clients prepare them with documentation. But the practical priority
            is restoring a stable way to accept payments.
          </p>
        </Section>

        <Section heading="The reality of held funds">
          <p>
            When an aggregator closes an account, payouts may stop while a balance remains in the account. Held funds are
            usually tied to a review period or a reserve period. A reserve is money the processor holds back from your
            payouts, as protection against future chargebacks. Where Stripe states a hold period, it is commonly 90 to 120
            days. Stripe frames that window as time to cover chargebacks and disputes that may still arrive.
          </p>
          <p>
            Treat that window as general experience, not a promise. The actual release depends on your account, your dispute
            history, and the notices Stripe sends you. Three practical points matter most:
          </p>
          <CheckList
            items={[
              "Held funds are a cash flow problem to plan around. They are not money to assume is gone.",
              "Save and answer every reserve or hold notice. The notices carry the dates and conditions that govern the release.",
              "Record the held balance in your books as a receivable. That way your cash forecast stays honest while you wait.",
            ]}
          />
        </Section>

        <Section heading="First 48 hours checklist">
          <NumberedList
            items={[
              <>
                <strong className="text-gray-900">Save everything.</strong> Download your Stripe statements, payout reports,
                and customer and transaction lists. Save every email or dashboard notice about the closure or restriction,
                before your access changes.
              </>,
              <>
                <strong className="text-gray-900">Stop new sales into the account.</strong> Pause checkout, payment links,
                and subscriptions that charge through the closed or restricted account. New money should not flow into a
                held balance.
              </>,
              <>
                <strong className="text-gray-900">Tell affected customers what is happening.</strong> Use a short, factual
                message. Payments are moving to a new system, orders and delivery are unaffected, and refund questions will
                be answered.
              </>,
              <>
                <strong className="text-gray-900">Protect recurring revenue.</strong> List your active subscriptions and
                invoices paid by card on file. Plan how each one will be moved or reauthorized on the new accounts.
              </>,
              <>
                <strong className="text-gray-900">Check for hold and reserve notices.</strong> Note every date, amount, and
                condition Stripe gives you. Calendar the release review dates.
              </>,
              <>
                <strong className="text-gray-900">Do not guess at the trigger alone.</strong> Write down what changed in the
                60 days before the closure. Look for new products, a promotion, a volume spike, a rise in disputes, or a
                website change.
              </>,
              <>
                <strong className="text-gray-900">Start the replacement properly.</strong> Begin the underwriting file for a
                dedicated merchant account, using the checklist below. Do not open another quick signup account that carries
                the same risk.
              </>,
              <>
                <strong className="text-gray-900">
                  Call BlueCrest Group at <Phone /> if you want help.
                </strong>{" "}
                Or submit the <InlineLink href={FORM_HASH}>contact form</InlineLink> under &ldquo;Credit Card Processing /
                Merchant Account Help.&rdquo; BlueCrest can help run these steps and the placement that follows.
              </>,
            ]}
          />
        </Section>

        <Section heading="What not to do">
          <CheckList
            items={[
              <>
                <strong className="text-gray-900">Do not open a new account under another name or another EIN.</strong>{" "}
                Processors and aggregators match owners, websites, bank accounts, and devices. A disguised application
                usually leads to another closure. It can also make a legitimate placement harder.
              </>,
              <>
                <strong className="text-gray-900">Do not keep selling into a terminated account.</strong> New transactions
                sent to a closed account add to the held balance. They can also worsen the dispute picture.
              </>,
              <>
                <strong className="text-gray-900">Do not ignore reserve or hold notices.</strong> The notices contain the only
                official dates and conditions for your funds. Missing a response window can extend a hold.
              </>,
              <>
                <strong className="text-gray-900">Do not strip your website to reapply.</strong> Removing product pages,
                policies, or pricing creates the same information mismatch that triggers reviews. Underwriters compare the
                site to the application.
              </>,
              <>
                <strong className="text-gray-900">Do not assume the closure means your business cannot process cards.</strong>{" "}
                It usually means the account structure was wrong for the business. That is a fixable problem.
              </>,
            ]}
          />
        </Section>

        <Section heading="What a dedicated merchant account requires: the underwriting file checklist">
          <p>
            A dedicated MID is approved before you sell, based on a file an underwriter reviews. A MID is a merchant
            identification number, the identity issued for your business alone. Having these items ready speeds up placement
            and improves the terms you are offered:
          </p>
          <CheckList
            items={[
              "Business formation documents and EIN confirmation.",
              "Owner identification and ownership information for the owners the bank requires.",
              "Business bank statements, typically from the most recent months, showing operating activity.",
              "Processing history, including statements from the prior account. Include an honest summary of any closures, holds, or reserves.",
              "A website an underwriter can review. It needs clear contact information and product descriptions that match the application. It also needs published pricing where the business sells at listed prices, plus refund, shipping, and delivery policies that match actual practice.",
              <>
                Financial statements or <InlineLink href={BOOKKEEPING_PATH}>bookkeeping records</InlineLink> that support the
                volume you are asking to process.
              </>,
              "Chargeback and refund information, including what caused past disputes and what has changed.",
              "A short written explanation of the business model. State what is sold, when the customer is charged, and when the customer receives the product or service.",
            ]}
          />
          <p>
            BlueCrest assembles this file as part of Stabilization &amp; Placement. BlueCrest presents closures and holds
            directly, rather than hiding them. Underwriters respond better to a documented explanation than to a file that
            pretends nothing happened.
          </p>
        </Section>

        <Section heading="How BlueCrest prevents a repeat">
          <p>
            BlueCrest&apos;s <InlineLink href={HUB_PATH}>Stabilization &amp; Placement service</InlineLink> is built so one
            closure cannot stop the business again. BlueCrest fixes the underwriting file and the website compliance items
            that caused the mismatch. BlueCrest then places a dedicated MID through its processor and bank connections.
            BlueCrest also sets up backup MIDs, so the business runs on a small portfolio of accounts, not one account.
            Volume can be spread across those accounts, and volume can be moved between them. If one account is closed or
            held, the others keep taking payments.
          </p>
          <p>
            MID routing and health monitoring are put in place through BlueCrest&apos;s MID routing and health monitoring
            platform. Each account gets a health score from 0 to 100, updated continuously. A health score is one simple
            number that shows the condition of an account at a glance. Transactions are routed to the healthiest available
            account. The platform only reads transaction data, and it never holds or touches your money.
          </p>
          <p>
            After placement, Ongoing Payment Oversight adds a payments section to the monthly controller report. The section
            covers fees as a percentage of sales and the authorization rate. The authorization rate is the share of attempted
            transactions that are approved. The section also covers the chargeback ratio, reserves held and released, and the
            MID health trend. Payouts are reconciled to the books. So you see payment risk forming in a monthly report,
            instead of discovering it in a closure email.
          </p>
        </Section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Frequently asked questions</h2>
          <FaqList groups={stripeFaqs} />
        </section>

        <ClosingCta heading="Request a Payment Health Audit">
          <p>
            If your Stripe account was closed or restricted, start with a{" "}
            <InlineLink href={HUB_PATH}>Payment Health Audit</InlineLink>. BlueCrest reviews the closure, your processing history, and your
            current options. BlueCrest then walks you through the findings and the next steps. Contact BlueCrest Group in
            Newport Beach, California at <Phone />. Or submit the <InlineLink href={FORM_HASH}>contact form</InlineLink> and choose
            &ldquo;Credit Card Processing / Merchant Account Help.&rdquo;
          </p>
        </ClosingCta>
      </PaymentBody>
    </>
  );
}
