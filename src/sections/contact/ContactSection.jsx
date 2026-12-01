import { ArrowUpRight } from "lucide-preact";

export default function ContactSection({ setResumeModalOpen }) {
  return (<section
            class="contact-panel"
            id="contact"
            aria-labelledby="contact-title"
          >
            <div class="contact-panel__inner">
              <div class="contact-panel__content">
                <h2 id="contact-title">
                  Let’s build something useful<span>.</span>
                </h2>
                <p>
                  I’m looking to help teams deliver scalable, user-focused
                  products. Tell me what you’re making, and let’s talk.
                </p>
                <button
                  class="contact-panel__action"
                  type="button"
                  onClick={() => setResumeModalOpen(true)}
                >
                  Download Resume <ArrowUpRight aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>
  );
}
