import { useState } from "react";
import PageMeta from "../components/PageMeta.jsx";
import Reveal from "../components/Reveal.jsx";
import { ArrowUpRight, InstagramIcon } from "../components/Icons.jsx";
import { site } from "../data/site.js";
import { submitInquiry } from "../lib/contact.js";

const initialValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  projectType: "",
  budget: "",
  location: "",
  message: "",
};

const projectTypes = [
  "Residential — new build",
  "Residential — renovation",
  "Interior design",
  "Commercial / workplace",
  "Retail / hospitality",
  "Landscape",
  "Exhibition",
  "Something else",
];

const budgets = [
  "Under OMR 25,000",
  "OMR 25,000 – 75,000",
  "OMR 75,000 – 150,000",
  "OMR 150,000 – 300,000",
  "Above OMR 300,000",
  "To be discussed",
];

const validate = (values) => {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please tell us a little more about the project.";
  }
  return errors;
};

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(firstField)?.focus();
      return;
    }

    setStatus("submitting");
    setErrorMessage("");
    try {
      await submitInquiry(values);
      setStatus("success");
      setValues(initialValues);
    } catch (error) {
      setStatus("error");
      setErrorMessage(error.message);
    }
  };

  const fieldProps = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: update,
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <>
      <PageMeta
        title="Contact"
        description="Tell Cutting Edge Century about your project — architecture, interiors, renovation or design-build in Muscat, Oman."
      />

      <header className="page-head">
        <div className="container">
          <div className="page-head__top">
            <p className="eyebrow">
              <span className="eyebrow__index">06</span>
              Contact
            </p>
            <p className="micro">Muscat, Sultanate of Oman</p>
          </div>
          <div className="page-head__grid">
            <h1 className="h1">
              Tell us about your next <em>project</em>.
            </h1>
            <div className="page-head__aside">
              <p className="lede">
                We would love to hear about your ideas, requirements and
                ambitions — and to tell you honestly how we would approach them.
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="contact-split">
            <Reveal className="contact-info">
              <div className="contact-info__media">
                <div className="media media--ratio-43">
                  <img
                    src="/images/detail-marble.jpg"
                    alt="Marble and walnut kitchen detail with soft daylight"
                    loading="lazy"
                  />
                </div>
                <p className="caption-row">
                  <span>Studio detail</span>
                  <span>Stone · Walnut · Light</span>
                </p>
              </div>

              <dl className="contact-detail-list">
                <div className="contact-detail">
                  <dt>Studio</dt>
                  <dd>{site.location}</dd>
                </div>
                <div className="contact-detail">
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </dd>
                </div>
                <div className="contact-detail">
                  <dt>Instagram</dt>
                  <dd>
                    <a href={site.instagram} target="_blank" rel="noreferrer">
                      {site.instagramHandle}
                    </a>
                  </dd>
                </div>
                <div className="contact-detail">
                  <dt>Hours</dt>
                  <dd>Sunday — Thursday, 9:00 — 18:00 GST</dd>
                </div>
              </dl>

              <div className="map-frame">
                <iframe
                  title="Cutting Edge Century studio location — Muscat, Oman"
                  src={site.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>

            <Reveal className="form-panel" delay={1}>
              {status === "success" ? (
                <div>
                  <div className="notice notice--success" role="status">
                    <strong>Thank you — your enquiry has been received.</strong>
                    We will review the details and come back to you within two
                    working days. For anything urgent, email{" "}
                    <a href={`mailto:${site.email}`}>{site.email}</a>.
                  </div>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    style={{ marginTop: 24 }}
                    onClick={() => setStatus("idle")}
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <>
                  <div className="form-panel__head">
                    <h2 className="h2">
                      Project <em>enquiry</em>
                    </h2>
                    <p>
                      A few details help us respond properly. Fields marked with
                      an asterisk are required.
                    </p>
                  </div>

                  <form className="form" onSubmit={handleSubmit} noValidate>
                    <div className="form-row">
                      <div className={`field ${errors.name ? "has-error" : ""}`}>
                        <label htmlFor="name">
                          Name <span className="req">*</span>
                        </label>
                        <input
                          {...fieldProps("name")}
                          type="text"
                          autoComplete="name"
                          placeholder="Your full name"
                        />
                        {errors.name && (
                          <span className="field__error" id="name-error">
                            {errors.name}
                          </span>
                        )}
                      </div>

                      <div className={`field ${errors.email ? "has-error" : ""}`}>
                        <label htmlFor="email">
                          Email <span className="req">*</span>
                        </label>
                        <input
                          {...fieldProps("email")}
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                        />
                        {errors.email && (
                          <span className="field__error" id="email-error">
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="field">
                        <label htmlFor="phone">Phone</label>
                        <input
                          {...fieldProps("phone")}
                          type="tel"
                          autoComplete="tel"
                          placeholder="+968"
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="company">Company</label>
                        <input
                          {...fieldProps("company")}
                          type="text"
                          autoComplete="organization"
                          placeholder="Optional"
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="field">
                        <label htmlFor="projectType">Project type</label>
                        <select {...fieldProps("projectType")}>
                          <option value="">Select a project type</option>
                          {projectTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="budget">Estimated budget</label>
                        <select {...fieldProps("budget")}>
                          <option value="">Optional</option>
                          {budgets.map((budget) => (
                            <option key={budget} value={budget}>
                              {budget}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="location">Project location</label>
                      <input
                        {...fieldProps("location")}
                        type="text"
                        placeholder="Area, city or country"
                      />
                    </div>

                    <div className={`field ${errors.message ? "has-error" : ""}`}>
                      <label htmlFor="message">
                        Message <span className="req">*</span>
                      </label>
                      <textarea
                        {...fieldProps("message")}
                        rows={5}
                        placeholder="Tell us about the site, the scope and your timing."
                      />
                      {errors.message && (
                        <span className="field__error" id="message-error">
                          {errors.message}
                        </span>
                      )}
                    </div>

                    {status === "error" && (
                      <div className="notice notice--error" role="alert">
                        <strong>Your enquiry was not sent.</strong>
                        {errorMessage}
                      </div>
                    )}

                    <div className="form__foot">
                      <p className="form__hint">
                        Your details are used only to respond to this enquiry.
                      </p>
                      <button
                        type="submit"
                        className="btn btn--solid"
                        disabled={status === "submitting"}
                      >
                        {status === "submitting" ? "Sending…" : "Send enquiry"}
                        {status !== "submitting" && (
                          <ArrowUpRight className="btn__arrow" />
                        )}
                      </button>
                    </div>
                  </form>

                  <p className="micro" style={{ marginTop: 22 }}>
                    Prefer to write directly?{" "}
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </p>
                </>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="statement">
            <div>
              <p className="eyebrow eyebrow--muted">Follow the studio</p>
              <h2 className="h2" style={{ marginTop: 16 }}>
                Work in progress, materials and <em>detail</em>.
              </h2>
            </div>
            <div className="statement__aside">
              <p className="body-copy" style={{ marginBottom: 22 }}>
                Studio notes, site progress and finished projects are shared on
                Instagram. Send a direct message there if that is easier.
              </p>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="btn btn--outline"
              >
                <InstagramIcon style={{ width: 15, height: 15 }} />
                {site.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
