import { useState } from "react";
import type { FormEvent } from "react";
import { getApplicationUrl } from "./config/formstr";

const roles = [
  "Software development",
  "Content creation",
  "Art and design",
  "Video and audio production",
  "Hosting and presenting",
  "Translation",
  "Community building",
  "Infrastructure and relays",
  "Sponsorship and partnerships",
  "Something else",
];

export default function ContributorForm() {
  const [prepared, setPrepared] = useState(false);
  const applicationUrl = getApplicationUrl();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPrepared(true);
  }

  return (
    <section id="join" className="join-section" aria-labelledby="join-title">
      <div className="join-intro">
        <div className="section-label">THE NETWORK / 003</div>
        <h2 id="join-title">
          Help build the <span>network.</span>
        </h2>
        <p>
          Developers, artists, educators, creators and independent thinkers.
          There is a place for you.
        </p>
        <p>No fees. No gatekeepers. Build something good.</p>
      </div>

      {applicationUrl ? (
        <div className="join-form">
          <h3>Become an OPS contributor.</h3>
          <p>
            Join a global community building independent media powered by
            people, Bitcoin and Nostr.
          </p>
          <p className="join-notice">
            Applications are handled through Formstr. Review the form before
            submitting your information.
          </p>
          <a
            className="button join-submit"
            href={applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Apply to join OPS ↗
          </a>
        </div>
      ) : (
        <form
          className="join-form"
          onSubmit={handleSubmit}
          onChange={() => setPrepared(false)}
        >
          <label htmlFor="join-name">Name or alias *</label>
          <input
            id="join-name"
            name="name"
            placeholder="What should we call you?"
            autoComplete="nickname"
            maxLength={100}
            required
          />

          <label htmlFor="join-contact">Nostr npub or email *</label>
          <input
            id="join-contact"
            name="contact"
            placeholder="How can we reach you?"
            maxLength={254}
            required
          />

          <fieldset>
            <legend>How would you like to contribute?</legend>
            <div className="join-roles">
              {roles.map((role) => (
                <label key={role} className="join-option">
                  <input type="checkbox" name="roles" value={role} />
                  <span>{role}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label htmlFor="join-about">Tell us about yourself</label>
          <textarea
            id="join-about"
            name="about"
            rows={4}
            maxLength={2000}
            placeholder="Your skills, ideas and ambitions..."
          />

          <label htmlFor="join-portfolio">
            Website or portfolio (optional)
          </label>
          <input
            id="join-portfolio"
            name="portfolio"
            type="url"
            maxLength={500}
            placeholder="https://"
          />

          <p className="join-notice">
            Preview only. Secure application delivery is in development. Your
            information is not sent or stored by this form.
          </p>

          <button className="button join-submit" type="submit">
            Preview registration →
          </button>

          {prepared && (
            <p className="join-confirmation" role="status">
              Your registration preview is ready. No information has been
              transmitted.
            </p>
          )}
        </form>
      )}
    </section>
  );
}
