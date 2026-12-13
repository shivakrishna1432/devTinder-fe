const SUPPORT_EMAIL = "support@devtinderonline.co.in";
const LAST_UPDATED = "December 13, 2026";

const pages = {
  about: {
    title: "About DevTinder",
    intro:
      "DevTinder is a community for developers to discover potential collaborators, share a little about themselves, and explore ideas to build together.",
    sections: [
      {
        title: "What you can do",
        paragraphs: [
          "Create a developer profile, discover other members, and send or respond to connection requests. DevTinder is designed to help people find one another; it does not guarantee a match, project, job, or business outcome.",
        ],
      },
      {
        title: "Payments",
        paragraphs: [
          "DevTinder currently does not offer paid plans or accept payments. If paid features are introduced, their prices and applicable terms will be shown before purchase.",
        ],
      },
      {
        title: "Get in touch",
        contactParagraphIndex: 0,
        paragraphs: ["For questions or feedback, email us at"],
      },
    ],
  },
  pricing: {
    title: "Pricing Details",
    intro:
      "DevTinder is currently free to use. Users can discover developers, create profiles, and connect with other members without paying any subscription fees.",
    sections: [
      {
        title: "Current Pricing",
        paragraphs: [
          "All currently available DevTinder features are free. There are no subscription charges, registration fees, or mandatory payments.",
        ],
      },
      {
        title: "Future Paid Features",
        paragraphs: [
          "We may introduce optional premium features or paid plans in the future. If introduced, their prices, billing frequency, features, and applicable terms will be clearly displayed before users make a purchase.",
        ],
      },
      {
        title: "Payment Methods",
        paragraphs: [
          "DevTinder currently does not accept online payments. Payment options and processing details will be provided if paid services are introduced.",
        ],
      },
      {
        title: "Contact",
        contactParagraphIndex: 0,
        paragraphs: ["For pricing-related questions, contact us at"],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    intro:
      "This policy explains how DevTinder handles information when you use devtinderonline.co.in.",
    sections: [
      {
        title: "Information you provide",
        paragraphs: [
          "When you create an account, we process your name, email address, and sign-in information. You may also choose to add a profile photo URL, age, gender, and an introduction. We process connection requests and related actions so the service can work.",
        ],
      },
      {
        title: "How information is used",
        paragraphs: [
          "Information is used to create and maintain accounts, display profiles to other members, facilitate discovery and connection requests, keep the service working, and respond to support requests.",
        ],
      },
      {
        title: "Sharing and storage",
        paragraphs: [
          "We do not sell personal information. Information is sent to the service systems and infrastructure needed to operate DevTinder, and may be disclosed if required by law or needed to protect the service and its users. Profile details you add are visible to other DevTinder members as part of the service.",
        ],
      },
      {
        title: "Your choices and requests",
        contactParagraphIndex: 0,
        paragraphs: [
          "You can update profile details through your account. To ask a privacy question or request access, correction, or deletion of account information, contact us at",
          "We may retain information where necessary to operate the service, meet legal obligations, or resolve disputes.",
        ],
      },
      {
        title: "Changes to this policy",
        paragraphs: [
          "We may update this policy as DevTinder changes. The current version and its update date will be posted on this page.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms and Conditions",
    intro:
      "By creating an account or using DevTinder, you agree to these terms. If you do not agree, do not use the service.",
    sections: [
      {
        title: "The service",
        paragraphs: [
          "DevTinder helps developers discover member profiles and manage connection requests. We do not guarantee that you will find a collaborator or that another member’s profile, identity, or statements are accurate.",
        ],
      },
      {
        title: "Your account and conduct",
        paragraphs: [
          "Provide accurate account information, keep your sign-in details secure, and use the service lawfully and respectfully. Do not impersonate others, misuse member information, interfere with the service, or use it to harass, deceive, or harm another person.",
          "You are responsible for the profile information you submit and for your interactions with other members. Do not post information that you do not have the right to share.",
        ],
      },
      {
        title: "Availability and changes",
        paragraphs: [
          "We may update, suspend, or discontinue parts of DevTinder to maintain or improve the service. We may restrict or suspend access when needed to address misuse or protect users and the service.",
        ],
      },
      {
        title: "Payments",
        paragraphs: [
          "DevTinder currently has no paid plans and does not accept payments. If paid services become available, the price, billing period, renewal and cancellation terms, and applicable refund conditions will be presented before you pay.",
        ],
      },
      {
        title: "Contact",
        contactParagraphIndex: 0,
        paragraphs: ["Questions about these terms? Contact us at"],
      },
    ],
  },
  refunds: {
    title: "Cancellation and Refund Policy",
    intro:
      "DevTinder currently does not offer paid plans or accept payments, so there are no current subscription charges to cancel or refund.",
    sections: [
      {
        title: "If paid plans are introduced",
        paragraphs: [
          "You will be able to cancel a recurring plan at any time. Cancellation will stop future renewals; unless the checkout terms say otherwise, access to a paid feature will continue until the end of the already-paid period.",
          "You may request a refund within 7 days of a charge by emailing us. Approved refunds will be returned to the original payment method. Duplicate charges or payment errors can be reported at any time. Any specific offer terms shown at checkout will also apply.",
        ],
      },
      {
        title: "How to contact us",
        contactParagraphIndex: 0,
        paragraphs: ["For a cancellation or refund question, contact us at"],
      },
    ],
  },
};

const PublicInfoPage = ({ page }) => {
  const content = pages[page];

  if (!content) return null;

  return (
    <main className="mx-auto w-full max-w-[900px] flex-1 px-4 py-12 sm:px-6 sm:py-16">
      <article className="rounded-[20px] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[0_12px_35px_rgba(39,48,73,.055)] sm:p-10">
        <p className="mb-3 text-[.74rem] font-extrabold uppercase tracking-[.14em] text-brand">
          DevTinder
        </p>
        <h1 className="m-0 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-[-.065em] text-[var(--ink)]">
          {content.title}
        </h1>
        <p className="mt-4 text-[.96rem] leading-[1.8] text-[var(--muted)]">
          {content.intro}
        </p>

        <div className="mt-9 space-y-8">
          {content.sections.map((section) => (
            <section key={section.title}>
              <h2 className="m-0 text-[1.15rem] font-extrabold tracking-[-.035em] text-[var(--ink)]">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className="mb-0 mt-3 text-[.9rem] leading-[1.8] text-[var(--muted)]"
                >
                  {paragraph}
                  {index === section.contactParagraphIndex && (
                    <>
                      {" "}
                      <a
                        className="font-semibold text-brand underline underline-offset-2"
                        href={`mailto:${SUPPORT_EMAIL}`}
                      >
                        {SUPPORT_EMAIL}
                      </a>
                      .
                    </>
                  )}
                </p>
              ))}
            </section>
          ))}
        </div>

        <p className="mb-0 mt-10 border-t border-[var(--line)] pt-5 text-[.75rem] text-[var(--muted)]">
          Last updated: {LAST_UPDATED}
        </p>
      </article>
    </main>
  );
};

export default PublicInfoPage;
