/*
  The Donation Policy page wording. Plain data and types, imported by the page, the admin
  editor and the server, so the shape lives exactly once. The values below are the shipped
  defaults: with nothing published the page falls back to these.

  Each policy section holds a fixed list of paragraph boxes, so the admin can change a
  paragraph but cannot invent or lose one. Inside a box, each line is a line on the page, and
  a line starting with "- " becomes a bullet.

  Keep this file byte-identical in hcusa_custom_api and hcusa_custom_frontend: it is the
  cross-repo contract.
*/

export type DonationPolicySectionKey = "hero" | "policy" | "ctaBand";

export const DONATION_POLICY_SECTION_LABELS: Record<DonationPolicySectionKey, string> = {
  hero: "Hero",
  policy: "Policy sections",
  ctaBand: "Give Hope. Inspire Change",
};

export const DONATION_POLICY_SECTION_KEYS = Object.keys(
  DONATION_POLICY_SECTION_LABELS,
) as DonationPolicySectionKey[];

export type DonationPolicyPageContent = {
  visible: Record<DonationPolicySectionKey, boolean>;

  hero: {
    eyebrow: string;
    headingStart: string;
    headingAccent: string;
    body: string;
    cta: string;
    /* Which donation popup the button opens. */
    form: string;
    image: string;
    imageAlt: string;
  };

  policy: {
    sections: { title: string; paragraphs: string[] }[];
  };
};

/* Stand-in artwork, borrowed from the About Us set, until a real file is uploaded. */
const HERO_PHOTO = "/images/about-us/story-rifat.webp";

export const donationPolicyDefaults: DonationPolicyPageContent = {
  visible: {
    hero: true,
    policy: true,
    ctaBand: true,
  },

  hero: {
    eyebrow: "Mission-Aligned",
    headingStart: "Donation",
    headingAccent: "Policy",
    body: "How we allocate, safeguard and account for every gift, and what happens if something needs to be corrected.",
    cta: "Donate Today",
    form: "general",
    image: HERO_PHOTO,
    imageAlt: "Children smiling at a Human Concern USA project",
  },

  policy: {
    sections: [
      {
        title: "Our Commitment",
        paragraphs: [
          "At Human Concern International (“HCI”), we recognize that donors entrust us with their contributions to support humanitarian aid and global relief efforts. We are fully committed to managing these funds responsibly, ethically and transparently to ensure they are used for the intended charitable purposes.",
          "HCI prioritizes fund allocation based on donor preferences and designated projects. When a donor specifies a particular country or initiative, we strive to direct the funds accordingly. However, in cases where a specific project may no longer require funds, for example, if a program has completed or a regulatory restriction applies, HCI reserves the right to reallocate donations toward other high-priority initiatives that support vulnerable communities, so that every contribution continues to make a meaningful impact where it is most needed.",
        ],
      },
      {
        title: "How Funds Are Used",
        paragraphs: [
          "HCI's donations support a wide range of humanitarian initiatives, including:",
          "- Emergency relief: immediate support for disaster and crisis-stricken regions.\n- Healthcare & medical aid: providing access to essential medical services.\n- Food security programs: distributing food to underprivileged communities.\n- Education & sponsorships: funding schools, scholarships and child welfare programs.\n- Sustainable development: investing in long-term solutions to poverty and economic disparity.",
          "Our annual reports and financial statements ensure complete transparency regarding fund distribution and impact.",
        ],
      },
      {
        title: "Donation Refund Policy",
        paragraphs: [
          "Can a charity return a donor's gift?",
          "According to Canadian charitable law, once a donation is made, ownership is legally transferred to the charity, meaning that refunds are generally not permitted. Registered charities, including HCI, must use all donations strictly for their stated charitable objectives.",
          "However, in exceptional cases where an error has occurred, such as an incorrect donation amount or a duplicate payment, HCI may consider refund requests on a case-by-case basis. If you believe an error has been made with your donation, please contact our donor support team as soon as possible to discuss next steps. See the Canada Revenue Agency for further details.",
        ],
      },
      {
        title: "Transparency & Accountability",
        paragraphs: [
          "At HCI, we believe in full transparency with our donors. To maintain trust, we:",
          "- provide detailed financial reports outlining fund distribution;\n- work closely with auditors and regulatory bodies to ensure compliance;\n- offer donors the opportunity to receive updates on how their contributions are being used.",
          "HCI remains dedicated to upholding the highest ethical standards in managing charitable donations. Your generosity enables us to continue making a lasting impact on communities in need.",
        ],
      },
      {
        title: "Further Inquiries",
        paragraphs: [
          "For further inquiries about our donation policy, designated fund allocation, or refund requests, please contact us:",
          "Human Concern International\n877 Shefford Road, Unit 4, Ottawa, ON K1J 8H9\n1-800-587-6424\ninfo@humanconcern.org",
        ],
      },
    ],
  },
};

export const DONATION_POLICY_LIMIT_LONG = 4000;
export const DONATION_POLICY_LIMIT_SHORT = 200;
export const DONATION_POLICY_LONG_FIELDS = new Set(["body", "imageAlt", "paragraphs"]);
