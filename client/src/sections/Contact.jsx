import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { FaFacebookF, FaGithub, FaLinkedin } from "react-icons/fa";

const contactEmail = "shantosr3559@gmail.com";
const emailHref = `mailto:${contactEmail}?subject=Portfolio%20inquiry`;
const fieldLabels = {
  name: "Name",
  email: "Email",
  subject: "Subject",
  message: "Message",
};

const getFieldError = (field) => {
  if (field.required && !field.value.trim()) {
    return `${fieldLabels[field.name]} is required.`;
  }
  if (field.type === "email" && field.value && !field.validity.valid) {
    return "Enter a valid email address.";
  }
  return "";
};

const Contact = () => {
  const [errors, setErrors] = useState({});
  const [draftReady, setDraftReady] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = [...form.querySelectorAll("input, textarea")];
    const nextErrors = Object.fromEntries(
      fields.map((field) => [field.name, getFieldError(field)]),
    );
    setErrors(nextErrors);

    const invalidField = fields.find((field) => nextErrors[field.name]);
    if (invalidField) {
      invalidField.focus();
      setDraftReady(false);
      return;
    }

    const formData = new FormData(form);
    const name = formData.get("name").toString().trim();
    const email = formData.get("email").toString().trim();
    const phone = formData.get("phone").toString().trim();
    const subject = formData.get("subject").toString().trim();
    const message = formData.get("message").toString().trim();
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      "",
      message,
    ].join("\n");

    setDraftReady(true);
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleBlur = (event) => {
    const field = event.currentTarget;
    setErrors((current) => ({
      ...current,
      [field.name]: getFieldError(field),
    }));
  };

  const handleChange = (event) => {
    const field = event.currentTarget;
    if (!errors[field.name]) return;
    setErrors((current) => ({
      ...current,
      [field.name]: getFieldError(field),
    }));
  };

  const fieldClassName =
    "mt-2 min-h-11 w-full rounded-xl border border-border bg-surface-raised px-3.5 py-3 text-sm text-copy placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

  const renderError = (name) =>
    errors[name] ? (
      <span id={`${name}-error`} className="mt-1 block text-sm text-danger">
        {errors[name]}
      </span>
    ) : null;

  return (
    <section id="contact" className="section-padding">
      <div className="section-container">
        <div className="mb-8 max-w-2xl">
          <p className="section-kicker mb-4">CONTACT</p>
          <h2 className="section-title">
            Let&apos;s <span className="text-primary">connect.</span>
          </h2>
          <p className="mt-4 leading-7 text-muted">
            I&apos;m a recent CSE graduate looking for entry-level or internship
            opportunities in software development and IT. Send a message or
            connect with me directly.
          </p>
        </div>

        <div className="surface-card p-5 sm:p-8">
          <h3 className="text-xl font-bold text-copy">Send a message</h3>
          <form
            className="mt-6 grid gap-4 md:grid-cols-2"
            onSubmit={handleSubmit}
            noValidate
          >
            <label className="text-sm font-medium text-copy">
              Name
              <input
                className={fieldClassName}
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your full name"
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                onBlur={handleBlur}
                onChange={handleChange}
              />
              {renderError("name")}
            </label>

            <label className="text-sm font-medium text-copy">
              Email
              <input
                className={fieldClassName}
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                onBlur={handleBlur}
                onChange={handleChange}
              />
              {renderError("email")}
            </label>

            <label className="text-sm font-medium text-copy">
              Phone <span className="font-normal text-muted">(optional)</span>
              <input
                className={fieldClassName}
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="+8801XXXXXXXXX"
              />
            </label>

            <label className="text-sm font-medium text-copy">
              Subject
              <input
                className={fieldClassName}
                type="text"
                name="subject"
                placeholder="Subject"
                required
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "subject-error" : undefined}
                onBlur={handleBlur}
                onChange={handleChange}
              />
              {renderError("subject")}
            </label>

            <label className="text-sm font-medium text-copy md:col-span-2">
              Message
              <textarea
                className={`${fieldClassName} min-h-36 resize-y`}
                name="message"
                placeholder="Tell me about the opportunity or collaboration..."
                required
                rows={5}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                onBlur={handleBlur}
                onChange={handleChange}
              />
              {renderError("message")}
            </label>

            <div className="md:col-span-2">
              <button type="submit" className="primary-button">
                <Send size={16} aria-hidden="true" />
                Open email draft
              </button>
              <p className="mt-3 text-sm leading-6 text-muted">
                This opens your email app with a prefilled draft. Review and
                send it there; this website does not send or store your message.
              </p>
              <p className="mt-2 min-h-6 text-sm font-medium text-primary" aria-live="polite">
                {draftReady
                  ? "Your email app should open with the draft ready to review."
                  : ""}
              </p>
            </div>
          </form>

          <div className="mt-6 border-t border-border pt-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
              Direct channels
            </h3>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href="https://linkedin.com/in/shanto-roy-435007329"
                target="_blank"
                rel="noreferrer"
                aria-label="Connect on LinkedIn (opens in a new tab)"
                className="icon-button"
              >
                <FaLinkedin size={19} aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/santoroy.99/"
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Facebook profile (opens in a new tab)"
                className="icon-button"
              >
                <FaFacebookF size={18} aria-hidden="true" />
              </a>
              <a
                href={emailHref}
                aria-label={`Email ${contactEmail}`}
                className="icon-button"
              >
                <Mail size={19} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/ShantoDIU29"
                target="_blank"
                rel="noreferrer"
                aria-label="Visit GitHub profile (opens in a new tab)"
                className="icon-button"
              >
                <FaGithub size={19} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
