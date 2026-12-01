import { ArrowUp } from "lucide-preact";

export default function SiteFooter({}) {
  return (
    <footer class="site-footer">
          <div class="site-footer__inner">
            <a class="site-footer__brand" href="#home">
              ISRAEL<span>.</span>
            </a>
            <nav class="site-footer__nav" aria-label="Footer navigation">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#work">Work</a>
              <a href="#contact">Contact</a>
            </nav>
            <p class="site-footer__copyright">
              © {new Date().getFullYear()} Israel
            </p>
            <a class="site-footer__top" href="#home">
              Back to top <ArrowUp aria-hidden="true" />
            </a>
          </div>
        </footer>
  );
}
