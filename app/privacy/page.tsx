import LegalPage from "../components/LegalPage";
import { pageMetadata } from "../lib/seo";

/** Published on the privacy page of Rental Growth Systems, the network this site belongs to. */
const PRIVACY_EMAIL = "adam@rentalgrowthsystems.com";

function PrivacyEmail() {
  return <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>;
}

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Construction Rental Finder collects, uses and shares information, including how rental inquiries are shared with equipment rental providers and your choices.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Privacy", href: "/privacy" },
      ]}
      lastUpdated="December 24, 2026"
      intro="This policy explains what information Construction Rental Finder collects, how we use and share it, and the choices you have."
    >
      <section>
        <h2>Who we are</h2>
        <p>
          Construction Rental Finder (&ldquo;we,&rdquo; &ldquo;us&rdquo; or &ldquo;our&rdquo;) is an online directory and
          referral service that helps connect people with construction equipment rental providers.
          We are part of the Rental Growth Systems network. We are not the company that supplies
          the equipment: rentals are arranged directly between you and the provider. This policy
          applies to this website and the forms on it.
        </p>
      </section>

      <section>
        <h2>Information you choose to submit</h2>
        <p>When you send a rental inquiry, we collect:</p>
        <ul>
          <li>your name, email address and phone number;</li>
          <li>the type of equipment you need;</li>
          <li>your jobsite location, such as a city and state or ZIP code;</li>
          <li>when you need the equipment and for how long;</li>
          <li>any project notes or other requirements you choose to add.</li>
        </ul>
        <p>
          When a rental company or jobsite service provider applies for featured placement, we
          collect the company name, a contact person&apos;s name, email address and phone number, the
          company&apos;s location, service area and services, and any notes included.
        </p>
        <p>
          We also receive the equipment type or location you enter into the site search. Please
          don&apos;t include sensitive personal information in any form.
        </p>
      </section>

      <section>
        <h2>How we use this information</h2>
        <p>We use the information you submit to:</p>
        <ul>
          <li>review rental inquiries and connect them with relevant rental providers;</li>
          <li>contact you about your inquiry, application or question;</li>
          <li>review applications from rental companies and follow up about directory listings and placements;</li>
          <li>manage our relationships with providers, including paid referrals;</li>
          <li>understand which pages and links lead to inquiries;</li>
          <li>operate, maintain and improve the directory;</li>
          <li>protect the site against spam, fraud and misuse.</li>
        </ul>
      </section>

      <section>
        <h2>How we share rental inquiries</h2>
        <p>
          Connecting you with rental providers is the purpose of a rental inquiry. When you submit
          one, we may share it with one or more providers that could fulfill the rental you
          requested. The information shared may include your name and contact details, the equipment
          you requested, your jobsite location, your rental timing and any relevant project notes.
        </p>
        <p>
          Those providers may contact you about equipment availability, pricing, delivery and
          rental arrangements. Each provider is an independent business that handles your
          information under its own privacy practices, and we do not control how it does so.
        </p>
      </section>

      <section>
        <h2>Paid referrals and the sale of personal information</h2>
        <p>
          Participating providers may pay Rental Growth Systems for qualified leads,
          introductions, directory placements or marketing services. This means payment may be
          received in connection with a rental inquiry that is shared with a provider.
        </p>
        <p>
          Privacy laws define a &ldquo;sale&rdquo; of personal information in different ways, and some
          definitions may cover a paid referral. Where a privacy law that applies to us gives you
          the right to opt out of the sale or sharing of your personal information, you can use that
          right by emailing <PrivacyEmail />.
        </p>
        <p>
          If you would rather not have your information shared with providers, don&apos;t submit a
          rental inquiry. You can contact the companies in our directory yourself instead. If you
          have already submitted one, email us and ask us to stop sharing it. We can&apos;t take back
          information a provider has already received, but you can ask that provider directly.
        </p>
      </section>

      <section>
        <h2>Information collected automatically, analytics and cookies</h2>
        <p>
          Like most websites, the servers and infrastructure that host this site may record
          standard technical information when you visit, such as your IP address, browser type,
          device information, pages visited and the date and time of your visit. This is used to
          deliver the site, keep it secure and troubleshoot problems.
        </p>
        <p>
          When you follow a link to our rental inquiry form, your browser stores which page and
          link you came from. That information is included with your inquiry if you submit it, so we
          know which parts of the site are useful.
        </p>
        <p>
          Our forms are embedded from a third-party service (see &ldquo;Service providers&rdquo; below).
          On pages with a form, that service may use cookies or similar browser storage and collect
          technical information, such as the page the form appears on, details about your browser
          or device, and whether the form was viewed. It may also remember details you entered so it
          can fill them in later, and run a security check to block automated submissions.
        </p>
        <p>
          We do not currently run a separate website analytics or advertising tool on this site. If
          we introduce one, we will update this policy to describe what is collected and any choices
          available to you. Most browsers let you block or delete cookies and stored site data
          through their settings, although the forms may not work properly without them.
        </p>
      </section>

      <section>
        <h2>Service providers</h2>
        <p>
          We rely on third-party service providers to operate the site. They may process
          information on our behalf as needed to provide their services to us. They include:
        </p>
        <ul>
          <li>
            GoHighLevel, also known as LeadConnector, which provides the rental inquiry form on our
            Find Rentals page and the featured placement application on our For Rental Companies
            page. It collects and stores those submissions, and we use it to manage contact
            information and follow up;
          </li>
          <li>Vercel, which hosts this website.</li>
        </ul>
        <p>
          We may also share information if required by law, to protect our rights or the safety
          of others, or as part of a business transfer such as a merger or acquisition.
        </p>
      </section>

      <section>
        <h2>Third-party links</h2>
        <p>
          The site may link to websites operated by rental providers or other third parties. We
          are not responsible for the content or privacy practices of those sites, and we
          encourage you to review their policies before sharing information with them.
        </p>
      </section>

      <section>
        <h2>Data security and retention</h2>
        <p>
          We take reasonable measures to protect the information we collect. However, no method
          of transmission over the internet or electronic storage is completely secure, and we
          cannot guarantee absolute security. We keep submitted information only as long as
          reasonably needed for the purposes described in this policy or as required by law.
          Providers that receive a rental inquiry keep their own records of it.
        </p>
      </section>

      <section>
        <h2>Children&apos;s privacy</h2>
        <p>
          This site is intended for adults and businesses. It is not directed to children under
          13, and we do not knowingly collect personal information from children. If you believe
          a child has provided us with personal information, please contact us so we can delete it.
        </p>
      </section>

      <section>
        <h2>Marketing messages and opting out</h2>
        <p>
          If we send you marketing emails, you can unsubscribe using the link in the message or by
          emailing us. If you agreed to receive text messages from us, you can reply STOP to any
          message to opt out. We may still contact you about an inquiry or application you
          submitted. To stop messages from a rental provider, contact that provider.
        </p>
      </section>

      <section>
        <h2>Your privacy rights</h2>
        <p>
          You can ask us to access, correct or delete the personal information you have submitted
          by emailing <PrivacyEmail />. Depending on where you live, you may have additional rights
          under applicable law, such as opting out of certain uses or sharing of your information.
        </p>
        <p>
          We may need to confirm your identity before acting on a request. Some requests may be
          limited by law, and we may keep information we need for legal, security or
          record-keeping reasons.
        </p>
      </section>

      <section>
        <h2>Changes to this policy</h2>
        <p>
          We may update this policy as the site grows. When we do, we will revise the
          &ldquo;Last updated&rdquo; date at the top of this page. Material changes will be reflected here
          before they take effect.
        </p>
      </section>

      <section>
        <h2>Contact us</h2>
        <p>
          For questions about this policy, or to make a privacy request, email <PrivacyEmail />.
        </p>
      </section>
    </LegalPage>
  );
}
