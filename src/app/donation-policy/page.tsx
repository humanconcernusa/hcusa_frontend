import { DonateProvider } from "@/components/donate/donate-context";
import { CtaBand } from "@/components/home/cta-band";
import {
  DonationPolicyAccordion,
  DonationPolicyHero,
} from "@/components/donation-policy/donation-policy-sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  getPublishedDonationPolicy,
  getPublishedHeader,
} from "@/content/published";

export const metadata = {
  title: "Donation Policy | Human Concern USA",
  description:
    "How Human Concern allocates, safeguards and accounts for every gift, and what happens if something needs to be corrected.",
};

/* The same band as the other pages, carrying this page's destinations. */
const CTA_BAND = {
  headingStart: "Give Hope.",
  headingAccent: "Inspire",
  headingEnd: "Change",
  subtitle: "We'd love to hear from you.",
  primaryCta: "Become a Volunteer",
  secondaryCta: "Travel with Us",
};

export default async function DonationPolicyPage() {
  const [content, header] = await Promise.all([
    getPublishedDonationPolicy(),
    getPublishedHeader(),
  ]);

  return (
    <DonateProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-surface focus:px-6 focus:py-3 focus:text-ink focus:shadow-raised"
      >
        Skip to content
      </a>

      {/* The header floats over the hero, so nothing above it needs spacing. */}
      <div className="relative isolate">
        <SiteHeader className="absolute inset-x-0 top-2 z-20" content={header} />

        <main id="main" className={content.visible.hero ? undefined : "pt-32 lg:pt-[7.5rem]"}>
          {content.visible.hero ? <DonationPolicyHero content={content.hero} /> : null}
          {content.visible.policy ? (
            <DonationPolicyAccordion content={content.policy} />
          ) : null}
          {content.visible.ctaBand ? <CtaBand content={CTA_BAND} /> : null}
        </main>
      </div>

      <SiteFooter />
    </DonateProvider>
  );
}
