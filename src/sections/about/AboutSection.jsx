import { Bot, CodeXml, Database, Palette } from "lucide-preact";
import { Me } from "../../assets/index.js";

export default function AboutSection({ aboutPanelRef, aboutVisible }) {
  return (
    <section
            class="about-panel"
            id="about"
            aria-labelledby="about-title"
            ref={aboutPanelRef}
          >
            <div
              class={`about-panel__inner${aboutVisible ? " about-panel__inner--visible" : ""}`}
            >
              <header class="about-panel__heading">
                <h2 id="about-title">
                  About me<span>.</span>
                </h2>
              </header>
              <div class="about-panel__layout">
                <figure class="about-panel__portrait">
                  <img src={Me} alt="Illustrated portrait of Israel" />
                  <figcaption>
                    <span>ISRAEL</span>
                    <span>SOFTWARE DEVELOPER</span>
                  </figcaption>
                </figure>
                <div class="about-panel__details">
                  <p class="about-panel__intro">
                    <span class="about-panel__highlight">
                      I build fast, responsive, accessible web applications
                    </span>{" "}
                    that turn thoughtful designs into production-ready products.
                  </p>
                  <p class="about-panel__bio">
                    I work with React, Next.js, JavaScript, Tailwind CSS, and
                    Firebase to build polished interfaces, authentication, and
                    data features. I care about performance, cross-browser
                    support, and maintainable code. I use tools like Claude Code
                    and Codex to speed up debugging, refactoring, and testing,
                    while reviewing and owning everything I ship. I’m looking to
                    help teams deliver scalable, user-focused products.
                  </p>
                  <h3 class="about-panel__skills-title">Tech stack</h3>
                  <div class="skill-groups">
                    <article class="skill-group">
                      <h4>
                        <CodeXml aria-hidden="true" /> Front end
                      </h4>
                      <ul>
                        <li>HTML5</li>
                        <li>CSS3</li>
                        <li>JavaScript (ES6+)</li>
                        <li>Angular</li>
                        <li>React</li>
                        <li>Next.js</li>
                        <li>Tailwind CSS</li>
                      </ul>
                    </article>
                    <article class="skill-group">
                      <h4>
                        <CodeXml aria-hidden="true" /> Back end
                      </h4>
                      <ul>
                        <li>Springboot</li>
                        <li>Java</li>
                        <li>Node.js</li>
                      </ul>
                    </article>
                    <article class="skill-group">
                      <h4>
                        <Database aria-hidden="true" /> Database
                      </h4>
                      <ul>
                        <li>Firebase Auth</li>
                        <li>Firestore</li>
                        <li>MySQL</li>
                        <li>PostgreSQL</li>
                        <li>Supabase</li>
                      </ul>
                    </article>
                    <article class="skill-group">
                      <h4>
                        <Palette aria-hidden="true" /> Design
                      </h4>
                      <ul>
                        <li>Figma</li>
                        <li>Adobe</li>
                      </ul>
                    </article>
                    <article class="skill-group">
                      <h4>
                        <Bot aria-hidden="true" /> AI agents
                      </h4>
                      <ul>
                        <li>Codex</li>
                        <li>Claude</li>
                        <li>Cursor</li>
                      </ul>
                    </article>
                  </div>
                </div>
              </div>
            </div>
          </section>
  );
}
