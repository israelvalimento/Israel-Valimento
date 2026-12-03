import { ArrowDown, ArrowUpRight, MapPin } from "lucide-preact";
import { MeSitting, ThroneBg } from "../../assets/index.js";
import Picture from "../../components/Picture.jsx";

export default function HomeSection({}) {
  return (
    <section class="game-menu" id="home" aria-label="Portfolio home">
            <Picture className="game-menu__backdrop" src={ThroneBg} alt="" aria-hidden="true" width={2576} height={1390} />
            <div class="game-menu__veil" aria-hidden="true" />
            <Picture className="game-menu__portrait" src={MeSitting} alt="Israel seated in an illustrated throne" width={1800} height={1800} priority />
            <header class="masthead">
              <a
                class="masthead__brand"
                href="#home"
                aria-label="Israel portfolio home"
              >
                <span class="masthead__mark" aria-hidden="true">
                  I
                </span>
                <span>
                  ISRAEL<span class="masthead__dot">.</span>
                </span>
              </a>
              <p class="masthead__edition">
                Personal portfolio <span>·</span> 2025—26
              </p>
            </header>
            <section class="title-menu" aria-labelledby="page-title">
              <h1 id="page-title">
                Israel<span class="title-menu__period">.</span>
              </h1>
              <p class="title-menu__role">
                Designer <span>×</span> Developer
              </p>
              <nav class="menu-list" aria-label="Main menu">
                <a class="menu-list__item menu-list__item--active" href="#home">
                  <span>Home</span>
                  <ArrowUpRight class="menu-list__arrow" aria-hidden="true" />
                </a>
                <a class="menu-list__item" href="#about">
                  <span>About me</span>
                  <ArrowUpRight class="menu-list__arrow" aria-hidden="true" />
                </a>
                <a class="menu-list__item" href="#work">
                  <span>Selected work</span>
                  <ArrowUpRight class="menu-list__arrow" aria-hidden="true" />
                </a>
                <a class="menu-list__item" href="#contact">
                  <span>Get in touch</span>
                  <ArrowUpRight class="menu-list__arrow" aria-hidden="true" />
                </a>
              </nav>
            </section>
            <footer class="game-menu__footer">
              <span>CREATIVE DEVELOPER</span>
              <span class="game-menu__coordinates">
                <MapPin class="game-menu__location-icon" aria-hidden="true" />{" "}
                CAVITE, PH
              </span>
              <a href="#home">
                SCROLL TO EXPLORE{" "}
                <ArrowDown class="game-menu__scroll-icon" aria-hidden="true" />
              </a>
            </footer>
          </section>
  );
}
