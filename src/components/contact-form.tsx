import { useState } from "react";
import { Mail, User, Phone, ArrowUpRight, ChevronDown } from "lucide-react";

/*
 * Contact form, shared by the homepage footer and the /contact page.
 *
 * Fields mirror the KDM Growth discovery form: first/last name, phone, email
 * and a required "primary goal" choice.
 *
 * The form is NOT connected to a real submission endpoint yet. The form ID /
 * endpoint hook below is the single integration point. Until it is supplied
 * the form never shows a false success message.
 */

export const contactFormConfig = {
  email: "support@kdmgrowth.com",
  // Form integration hook, paste the form ID / submission endpoint here when
  // supplied. Leave empty to keep the form local-only.
  ghlFormId: "",
  submitEndpoint: "",
};

export const contactGoals = [
  "Explore business services offered by KDM Growth.",
  "Seek advice or consultation for specific business needs.",
  "Learn how to use GoHighLevel for personal use.",
];

type Fields = { firstName: string; lastName: string; phone: string; email: string; goal: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { firstName: "", lastName: "", phone: "", email: "", goal: "" };

export function ContactForm({
  forceH1 = false,
  showHeading = true,
}: { forceH1?: boolean; showHeading?: boolean } = {}) {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const set = (key: keyof Fields) => (v: string) => setValues((s) => ({ ...s, [key]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!values.firstName.trim()) next.firstName = "Please enter your first name.";
    if (!values.lastName.trim()) next.lastName = "Please enter your last name.";
    if (!values.phone.trim()) next.phone = "Please enter your phone number.";
    else if (!/^[+()\d\s.-]{7,20}$/.test(values.phone.trim()))
      next.phone = "Please enter a valid phone number.";
    if (!values.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!values.goal) next.goal = "Please choose a goal.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("submitting");
    if (!contactFormConfig.submitEndpoint) {
      setTimeout(() => setStatus("error"), 400);
      return;
    }
    fetch(contactFormConfig.submitEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Submission failed");
        setValues(empty);
        setStatus("success");
      })
      .catch(() => setStatus("error"));
  };

  const heading = "Let’s build a system that works.";
  const headingHead = heading.split("build")[0] + "build";
  const headingTail = heading.split("build")[1] ?? "";
  const HeadingTag = forceH1 ? "h1" : "h2";

  const textField = (
    key: "firstName" | "lastName" | "phone" | "email",
    label: string,
    type: string,
    autoComplete: string,
    Icon: typeof User,
  ) => (
    <div className="cf-field-wrap">
      <label htmlFor={`contact-${key}`} className="cf-label">
        {label} <span aria-hidden="true">*</span>
      </label>
      <div className="cf-input-wrap">
        <input
          id={`contact-${key}`}
          name={key}
          type={type}
          autoComplete={autoComplete}
          value={values[key]}
          onChange={(e) => set(key)(e.target.value)}
          placeholder={`Enter your ${label.toLowerCase()}`}
          aria-required="true"
          aria-invalid={!!errors[key]}
          aria-describedby={errors[key] ? `contact-${key}-error` : undefined}
          className="cf-input"
        />
        <span aria-hidden="true" className="cf-input-icon">
          <Icon className="cf-glyph" />
        </span>
      </div>
      {errors[key] && (
        <p id={`contact-${key}-error`} className="cf-error">
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <div className="cf-form-panel">
      <div className="cf-form-content">
        {showHeading && (
          <>
            <HeadingTag id="contact-heading" className="cf-heading">
              {headingHead}
              <br className="cf-br" />
              {headingTail}
            </HeadingTag>
            <p className="cf-subtitle">
              Tell me what you need to improve in GoHighLevel, lead follow-up, funnels, or AI
              automation.
            </p>
          </>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          className={`cf-form${showHeading ? "" : " cf-form-flush"}`}
        >
          <div className="cf-grid">
            {textField("firstName", "First Name", "text", "given-name", User)}
            {textField("lastName", "Last Name", "text", "family-name", User)}
            {textField("phone", "Phone", "tel", "tel", Phone)}
            {textField("email", "Email", "email", "email", Mail)}
          </div>

          <div className="cf-field-wrap">
            <label htmlFor="contact-goal" className="cf-label">
              What is your primary goal for scheduling this call? <span aria-hidden="true">*</span>
            </label>
            <div className="cf-input-wrap">
              <select
                id="contact-goal"
                name="goal"
                value={values.goal}
                onChange={(e) => set("goal")(e.target.value)}
                aria-required="true"
                aria-invalid={!!errors.goal}
                aria-describedby={errors.goal ? "contact-goal-error" : undefined}
                className={`cf-input cf-select${values.goal ? "" : " is-empty"}`}
              >
                <option value="" disabled>
                  Select an option
                </option>
                {contactGoals.map((goal) => (
                  <option key={goal} value={goal}>
                    {goal}
                  </option>
                ))}
              </select>
              <span aria-hidden="true" className="cf-input-icon">
                <ChevronDown className="cf-glyph" />
              </span>
            </div>
            {errors.goal && (
              <p id="contact-goal-error" className="cf-error">
                {errors.goal}
              </p>
            )}
          </div>

          <button type="submit" disabled={status === "submitting"} className="cf-submit">
            {status === "submitting" ? "Submitting…" : "Let’s Discuss Your Business Needs"}
            {status !== "submitting" && <ArrowUpRight aria-hidden="true" />}
          </button>

          {status === "success" && (
            <p className="cf-status cf-status-success" role="status">
              Thanks, your message has been sent.
            </p>
          )}
          {status === "error" && (
            <p className="cf-status cf-status-error" role="status">
              This form isn’t connected to a submission endpoint yet. Please email{" "}
              <a href={`mailto:${contactFormConfig.email}`} className="cf-status-link">
                {contactFormConfig.email}
              </a>{" "}
              instead.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
