import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbSchema, faqPageSchema } from "@/lib/structured-data";
import { getRelatedServices, getServiceBySlug, serviceCategories, serviceFormLabel } from "@/data/services";
import {
  BOOKKEEPING_PATH,
  FORM_HASH,
  STRIPE_PATH,
  faqSchemaItems,
  hubFaqs,
  hubPage,
  hubServiceSchema,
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
  SeeAlso,
  relatedLinks,
} from "@/components/PaymentManagementLayout";

export const metadata: Metadata = buildMetadata({
  title: hubPage.title,
  description: hubPage.description,
  path: hubPage.path,
});

const service = getServiceBySlug("merchant-account-management")!;

export default function PaymentManagementPage() {
  const schemas = [
    hubServiceSchema(absoluteUrl(hubPage.path)),
    faqPageSchema(faqSchemaItems(hubFaqs)),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: hubPage.breadcrumb, path: hubPage.path },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <PaymentHero
        crumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: hubPage.breadcrumb }]}
        eyebrow={serviceCategories.find((c) => c.id === service.category)!.name}
        h1={
          <>
            Credit Card Processing &amp; <span className="text-[var(--color-brand-gold)]">Merchant Account Management</span>
          </>
        }
      />

      <PaymentBody formLabel={serviceFormLabel(service)} related={relatedLinks(getRelatedServices(service.slug))}>
        {/* Lead paragraph: the page's hook, larger than body copy (pack styling note). */}
        <div className="mb-8 rounded-r-2xl border-l-4 border-[var(--color-brand-gold)] bg-[var(--color-brand-blue)]/10 p-6 lg:p-8">
          <p className="text-xl lg:text-2xl leading-relaxed text-gray-800">
            <strong className="text-gray-900">Healthy payment management means more sales without more clients.</strong>{" "}
            Not every declined payment is a lost sale. Some declines are fraud blocks working as they should. Some are
            customers who simply try again and succeed. But a real share of declines are good customers who wanted to pay,
            and the payment failed because it hit the wrong account, or an account that was already struggling. When your
            merchant accounts are healthy, and each transaction is routed to the account most likely to approve it, more of
            those good payments succeed. Same customers. Same traffic. More completed sales. That is payment management at
            BlueCrest Group: treating your merchant account as a financial system that needs the same oversight as your
            books. A merchant account is the account that lets you accept credit and debit cards. The oversight covers
            audited fees, healthy accounts, and monthly reporting an owner can act on.
          </p>
        </div>
        <p className="mb-12 text-gray-600 text-lg leading-relaxed">
          <strong className="text-gray-900">
            BlueCrest&apos;s Payment Management service sits on the client&apos;s side of the table, not the processor&apos;s side.
          </strong>{" "}
          BlueCrest helps owners understand what they pay to accept cards. BlueCrest also helps owners see whether their
          merchant account is at risk, and how to keep payment income stable as the business grows.
        </p>

        <Section heading="What payment management means at BlueCrest Group">
          <p>
            Most businesses choose a payment processor once, when they first need to start selling. Then they never review
            it again. Fees creep up. Reserves appear without a clear explanation. A reserve is money the processor holds
            back from your payouts. Often the first sign of trouble is a closed account or held funds.
          </p>
          <p>
            Payment management closes that gap in three layers. First, an audit shows where you stand. Second, a
            stabilization project fixes what the audit finds. Third, ongoing oversight keeps the accounts healthy month
            after month.
          </p>
          <p>
            BlueCrest does this work inside its existing financial management offering. The audit ends with clear findings
            and recommended next steps. Placement work runs through BlueCrest&apos;s processor and bank connections. Ongoing
            results appear in the same monthly controller report that covers your close, reconciliations, and financial
            statements.
          </p>
        </Section>

        <Section heading="Layer 1: Payment Health Audit">
          <p>The Payment Health Audit is a one-time project. It answers three questions about your current card processing.</p>
          <NumberedList
            items={[
              <>
                <strong className="text-gray-900">What are you actually paying?</strong> BlueCrest reviews your processing
                statements and calculates your effective rate. The effective rate is total processing fees divided by total
                card sales. It shows the true cost of accepting cards in one number.
              </>,
              <>
                <strong className="text-gray-900">What fee exposure do you have?</strong> The audit identifies your reserve
                exposure and reviews the fee terms in your current agreement.
              </>,
              <>
                <strong className="text-gray-900">How close are you to a problem?</strong> The audit measures your chargeback
                ratio against the thresholds Visa and Mastercard use to flag accounts. The chargeback ratio is the number of
                chargebacks divided by the number of transactions. A chargeback is a payment a customer disputes through
                their bank, which then takes the money back. Visa runs a monitoring program called VAMP that flags accounts
                whose dispute levels get too high. Staying clear of the VAMP thresholds is part of what the monitoring
                watches.
              </>,
            ]}
          />
          <p>
            The audit ends with clear findings: what was found, what it costs you, and what risk it creates, followed by
            what BlueCrest recommends doing next. There is no obligation to continue to the next layer.
          </p>
          <SeeAlso href={STRIPE_PATH}>{stripePage.h1}</SeeAlso>
        </Section>

        <Section heading="Layer 2: Stabilization & Placement">
          <p>
            Stabilization &amp; Placement is the project that fixes what the audit finds. Businesses usually land here in one
            of three situations. Their account was closed, or their funds are being held, and they need to be taking
            payments again. Fees or reserves are squeezing their cash flow. Or they have simply outgrown the account they
            started with. Either way, the work is the same: rebuild the account setup properly this time, so the same
            problem does not come back.
          </p>
          <p>The work includes:</p>
          <NumberedList
            items={[
              <>
                <strong className="text-gray-900">
                  Putting MID routing and health monitoring in place through BlueCrest&apos;s MID routing and health
                  monitoring platform.
                </strong>{" "}
                Account health is then watched continuously, rather than discovered after a problem. Routing volume this way
                can improve authorization rates by 2 to 5%, because more transactions reach the accounts most likely to
                approve them. The authorization rate is the share of attempted transactions that are approved. Those extra
                completed payments are revenue from customers the business already has. No new clients are needed to earn
                it.
              </>,
              <>
                <strong className="text-gray-900">Fixing website compliance items that underwriters check.</strong> These
                include clear contact information, published refund and shipping policies, and product descriptions that
                match what the business actually sells.
              </>,
              <>
                <strong className="text-gray-900">Stabilizing the situation.</strong> With that visibility in place,
                BlueCrest establishes what triggered the closure or hold, how much money is affected, and the soundest route
                back to taking payments. That stops revenue leaking while the permanent setup is put in place.
              </>,
              <>
                <strong className="text-gray-900">
                  Placing a dedicated MID through BlueCrest&apos;s processor and bank connections.
                </strong>{" "}
                A dedicated MID is an account set up for your business alone and underwritten on your business. It is not a
                shared account under an aggregator. An aggregator is a company, such as Stripe or Square, that processes many
                businesses under its own master account.
              </>,
              <>
                <strong className="text-gray-900">Rebuilding the underwriting file for the new accounts.</strong> The
                underwriting file is the set of business documents a processor and its bank review before approving a new
                MID. The rebuild makes sure the business is described accurately and completely, so the new applications go
                in clean.
              </>,
              <>
                <strong className="text-gray-900">Setting up backup MIDs, not just one backup.</strong> BlueCrest builds a
                small portfolio of merchant accounts for the business: a primary account plus backup accounts. Volume can be
                spread across the accounts, and volume can be moved between them. That means no single closure or hold can
                stop the business taking payments.
              </>,
              <>
                <strong className="text-gray-900">Placing additional MIDs when the business needs more accounts.</strong>{" "}
                Growth is the usual reason: more sales volume than one account should carry, a new product line, or a new
                sales channel that should not share an account with the rest of the business. BlueCrest places the
                additional accounts through the same processor and bank connections, and each new account joins the same
                routing and monitoring, scored like the others from its first transaction.
              </>,
            ]}
          />
          <SeeAlso href={STRIPE_PATH}>{stripePage.h1}</SeeAlso>
        </Section>

        <Section heading="How the routing and monitoring platform works">
          <p>The platform works in three steps.</p>
          <div className="grid md:grid-cols-3 gap-4 !mt-6">
            {[
              {
                step: "1. Connect.",
                text: "The platform connects to your gateways, your shopping cart or CRM, and your processors. A gateway is the service that passes card transactions from your checkout to the processor. The platform sits between your checkout and your gateways. For most setups, connecting it takes minutes, not months, and it is a simple switch, not a rebuild. Data from every source is pulled together into a single view, so nothing about your payments sits in a separate system where it cannot be seen.",
              },
              {
                step: "2. Score.",
                text: "Every MID gets one health score, on a simple scale of 0 to 100. The score is updated continuously. It covers the account's health, how much volume the account can safely take, and how well it is approving transactions. Anyone can read account health at a glance, with no spreadsheet needed. Because the scoring never stops, you see risk as it develops, not after it has done damage. The platform also projects where an account's health is heading. It can flag roughly when an account is likely to cross a warning threshold, which gives you days to act.",
              },
              {
                step: "3. Route.",
                text: "Each transaction is sent to the healthiest available account. The choice is made automatically, in real time, as each transaction comes in. There are no manual routing rules to maintain. Routing can be set to prioritize what you care about most: account health, processing cost, or approval performance. Routing also respects each account's capacity. Volume is not pushed onto an account that cannot safely take it. That is how a business grows its volume without overloading one account. The same health data guides rebills. A rebill is a recurring charge, such as a subscription renewal, that runs automatically on a set schedule. Because BlueCrest can see which accounts are healthy at the moment a rebill is due, rebills are processed through the account in the best health at that time. A renewal that would have hit a struggling account, and likely been declined, is instead processed where it is most likely to succeed.",
              },
            ].map((card) => (
              <div key={card.step} className="bg-slate-50 rounded-2xl border border-gray-100 p-5">
                <p className="mb-3 text-sm font-bold uppercase tracking-wide text-[var(--color-brand-navy)]">{card.step}</p>
                <p className="text-gray-700 text-sm leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>
          <p>
            The monitoring sends early warnings while there is still time to act. One example is an authorization rate
            sliding over the past week. Others are a sudden spike in volume compared with the account&apos;s normal volume,
            and a chargeback ratio closing in on a network limit. When a warning appears, reporting can show what is driving
            it. The breakdown is by account, by card network, and by acquirer. The acquirer is the bank behind the merchant
            account. So the cause gets fixed instead of guessed at. Traffic can also be moved away from an at-risk account
            automatically, before a limit is breached.
          </p>
          <p>The platform is built to be safe to use:</p>
          <CheckList
            items={[
              "It works with any processor or gateway. It is not tied to one provider.",
              "It only reads your transaction data. It never holds or touches your money.",
              "Your customers' full card numbers are never stored.",
              "Your business's data is kept separate from every other business's data.",
            ]}
          />
        </Section>

        <Section heading="Layer 3: Ongoing Payment Oversight">
          <p>
            Ongoing Payment Oversight is a recurring service. It is for businesses that want their merchant accounts managed
            as part of their monthly financial reporting. A monthly statement tells you where you have been. Continuous
            monitoring shows where the accounts are heading. This service adds a payments section to the{" "}
            <InlineLink href={BOOKKEEPING_PATH}>monthly controller report</InlineLink>, covering:
          </p>
          <CheckList
            items={[
              "Fees as a percentage of sales, tracked month to month so fee creep is visible early.",
              "Authorization rate, with changes explained.",
              "Chargeback ratio, tracked against the Visa and Mastercard thresholds, with the trend shown over time.",
              "Reserves held and reserves released, so held money is never a surprise in the cash forecast.",
              "MID health trend, based on the health scores from BlueCrest's MID routing and health monitoring platform.",
              "Payouts reconciled to the books, so what the processor paid out matches what the accounting records show.",
            ]}
          />
          <p>
            Because the payments section sits inside the controller report, payment problems show up next to your cash flow
            and close information. Those are the numbers you already review each month.
          </p>
        </Section>

        <Section heading="Who this is for">
          <p>
            <strong className="text-gray-900">This service is for any business that accepts card payments.</strong> It does
            not matter how the card networks classify the business. Every processor assigns each business a risk
            classification, low risk or high risk, based on what it sells and how its customers behave. Payment management
            matters at both ends of that scale, for different reasons.
          </p>
          <p>
            If your business is classified low risk, the money is usually lost quietly. Fees creep up and are never audited.
            Good payments get declined for no obvious reason. A sudden sales spike or a run of disputes can still get a low
            risk account flagged, reserved, or closed, because no one was watching it. The audit, the routing, and the
            monthly oversight protect a healthy account and keep it healthy.
          </p>
          <p>
            If your business is classified high risk, the problems are louder. Aggregator accounts get closed with little
            warning. Reserves and held funds squeeze cash flow. One account is never enough, because the business is always
            one review away from not being able to take payments. The portfolio of accounts, the dedicated MIDs, and the
            continuous monitoring exist for exactly this situation.
          </p>
          <p>
            The businesses that get the most from it include e-commerce and direct-to-consumer brands, subscription
            businesses that live on rebills, health and wellness businesses, startups that scaled quickly on an aggregator
            account, and real estate related businesses that accept card payments. It is a strong fit when any of the
            following are true. Your processing fees have never been audited. A processor is holding reserves. Your
            chargebacks are rising. An account has been closed or threatened. Or the business is adding a new product line
            or sales channel that changes its payment risk.
          </p>
        </Section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Frequently asked questions</h2>
          <FaqList groups={hubFaqs} />
        </section>

        <ClosingCta heading="Request a Payment Health Audit">
          <p>
            Start with the audit. BlueCrest reviews your current processing, walks you through what it finds, and
            recommends next steps, with no obligation to continue. To begin, contact BlueCrest Group in Newport Beach,
            California at <Phone />. Or submit the <InlineLink href={FORM_HASH}>contact form</InlineLink> and choose &ldquo;Credit Card
            Processing / Merchant Account Help&rdquo; so your request reaches the right place.
          </p>
        </ClosingCta>
      </PaymentBody>
    </>
  );
}
