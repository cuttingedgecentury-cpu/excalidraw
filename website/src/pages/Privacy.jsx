import PageMeta from "../components/PageMeta.jsx";
import PageHead from "../components/PageHead.jsx";
import { site } from "../data/site.js";

export default function Privacy() {
  return (
    <>
      <PageMeta
        title="Privacy Policy"
        description="How Cutting Edge Century handles information submitted through this website."
      />

      <PageHead
        index="08"
        eyebrow="Information"
        title={
          <>
            Privacy <em>policy</em>.
          </>
        }
        intro="How the studio handles the information you share through this website."
        meta="Last updated December 2025"
      />

      <section className="section">
        <div className="container">
          <div className="prose">
            <h2 className="h3">What we collect</h2>
            <p>
              When you submit a project enquiry we collect the details you enter:
              your name, email address, and any phone number, company, project
              type, budget indication, project location and message you choose to
              provide. We do not collect payment details through this website.
            </p>

            <h2 className="h3">Why we collect it</h2>
            <p>
              Enquiry details are used only to understand your project and respond
              to you. They are stored in the studio&rsquo;s enquiry records and are
              not sold, rented or shared with third parties for marketing.
            </p>

            <h2 className="h3">How long we keep it</h2>
            <p>
              Enquiries are retained while a project is active and for a
              reasonable period afterwards, so that we can answer follow-up
              questions. You can ask us to delete your enquiry at any time.
            </p>

            <h2 className="h3">Cookies and analytics</h2>
            <p>
              This website does not set advertising cookies and does not run
              third-party tracking scripts. The map on the contact page is an
              embedded Google Maps frame, which is loaded from Google and subject
              to their policies.
            </p>

            <h2 className="h3">Your choices</h2>
            <p>
              To access, correct or delete the information you have sent us, email{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a> and we will respond
              within a reasonable period.
            </p>

            <h2 className="h3">Contact</h2>
            <p>
              {site.legalName}, {site.location}. Email{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
