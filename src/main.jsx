import { render } from "preact";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CodeXml,
  Database,
  Filter,
  LockKeyhole,
  MapPin,
  Palette,
  RotateCw,
  X,
} from "lucide-preact";
import { useEffect, useRef, useState } from "preact/hooks";
import ThroneBg from "./assets/imgs/ThroneBg.jpg";
import MeSitting from "./assets/imgs/MeSitting-optimized.png";
import Me from "./assets/imgs/Me.svg";
import ModalTemplate from "./assets/template/Modal.svg";
import GhostAnimatedSvg from "./assets/template/GhostAnimated.svg?raw";
import ResumePdf from "./assets/download/VALIMENTO_ISRAEL.pdf";
import BlueCoralPreview from "./assets/projects/BlueCoral.png";
import KawitPortalPreview from "./assets/projects/KawitPortal.png";
import AgribilisPreview from "./assets/projects/AgriBilis.png";
import StartapPreview from "./assets/projects/StarTap.png";
import BlueCoralIcon from "./assets/projects/icon/BlueCoralIcon.svg";
import KawitIcon from "./assets/projects/icon/KawitIcon.svg";
import AgribilisIcon from "./assets/projects/icon/AgriBilisIcon.svg";
import StartapIcon from "./assets/projects/icon/StarTapIcon.png";
import "./index.css";

const contactEmail = "icvalimento@gmail.com";
const projectTypes = ["Sample website", "E-commerce"];
const ghostCount = 3;

const projects = [
  {
    id: "blue-coral-ph",
    number: "01",
    name: "Blue Coral PH",
    icon: BlueCoralIcon,
    category: "Job Matching Platform",
    type: "Sample website",
    description:
      "Blue Coral PH is a job-matching platform designed to connect employers with skilled blue-collar workers in their local area. It allows employers to search for workers based on their skills and location, while giving workers a platform to showcase their abilities and find potential job opportunities. The platform aims to make the hiring process more accessible and efficient by helping employers and job seekers connect more easily.",
    technologies: [
      "React.js", "Vite", "JavaScript", "Tailwind CSS", "PHP", "REST API", "Aiven", "Render", "Docker", "Vercel", "Figma",
    ],
    liveUrl: "https://bluecoralph.com/",
    githubUrl: "",
    previewImage: BlueCoralPreview,
    previewUrl: "",
  },
  {
    id: "kawit-tourism-portal",
    number: "02",
    name: "Kawit Tourism Portal",
    icon: KawitIcon,
    category: "Tourism Management Platform",
    type: "Sample website",
    description:
      "Kawit Tourism Portal is a web-based tourism management platform developed to help promote local tourist destinations and improve access to tourism services in the Municipality of Kawit, Cavite. It allows visitors to explore tourist attractions, view location details, and make reservations for selected destinations. The platform also includes features for user verification, interactive maps, an AI-powered tourism assistant, and administrative tools for managing tourism information and monitoring reservation activities. The project aims to make tourism information more accessible while helping improve the management and promotion of local attractions.",
    technologies: [
      "Next.js", "React.js", "JavaScript", "Tailwind CSS", "Firebase", "Azure SQL", "Azure Maps", "Figma",
    ],
    liveUrl: "https://kawit-tawny.vercel.app/",
    githubUrl: "",
    previewImage: KawitPortalPreview,
    previewUrl: "",
  },
  {
    id: "agribilis",
    number: "03",
    name: "Agribilis",
    icon: AgribilisIcon,
    category: "Agricultural E-commerce Platform",
    type: "E-commerce",
    description:
      "Agribilis is an agricultural e-commerce platform designed to connect farmers, sellers, and customers through an online marketplace. It allows customers to browse agricultural products, purchase items, and place orders online, while providing sellers with tools to manage their products and track sales. The platform also includes shopping cart functionality, product bundles, multiple payment options such as GCash through PayMongo and Cash on Delivery, and an administrative dashboard for managing products, seller accounts, and website content. The project aims to make agricultural products more accessible while providing a convenient way for sellers to manage and grow their online business.",
    technologies: [
      "React.js", "Vite", "JavaScript", "Tailwind CSS", "PHP", "PayMongo", "Aiven", "Render", "Docker", "Vercel", "Figma",
    ],
    liveUrl: "https://agribilis.vercel.app/",
    githubUrl: "",
    previewImage: AgribilisPreview,
    previewUrl: "",
  },
  {
    id: "startap",
    number: "04",
    name: "Startap",
    icon: StartapIcon,
    category: "Digital Services Platform",
    type: "Sample website",
    description:
      "Startap is a digital platform designed to help businesses and individuals explore web development services and digital solutions for their needs. It showcases services such as website development, web design, e-commerce solutions, graphic design, and custom applications. The platform provides visitors with an accessible way to learn about available services, explore previous work, and connect directly for project inquiries. Its goal is to help turn business ideas into practical digital solutions through accessible and budget-conscious development services.",
    technologies: ["React.js", "Tailwind CSS", "Figma"],
    liveUrl: "https://startap-app.vercel.app/",
    githubUrl: "",
    previewImage: StartapPreview,
    previewUrl: "",
  },
];

function mountGhosts(field) {
  const parser = new DOMParser();
  const svgDocument = parser.parseFromString(GhostAnimatedSvg, "image/svg+xml");
  const sourceSvg = svgDocument.documentElement;
  sourceSvg.querySelector("metadata")?.remove();
  const sourceStyle = sourceSvg.querySelector("style");
  if (sourceStyle) {
    sourceStyle.textContent = `.glow{fill:var(--color-ghost)}.wave{animation:wave .9s ease-in-out infinite}@keyframes wave{0%,100%{transform:translateY(calc(var(--a)*-1))}50%{transform:translateY(var(--a))}}@media(prefers-reduced-motion:reduce){.wave{animation:none!important}}`;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fadeDuration = 600;
  const ghosts = [];
  const timers = new Set();
  let animationFrame = 0;
  let previousFrame = performance.now();
  let stopped = false;
  const random = (minimum, maximum) => minimum + Math.random() * (maximum - minimum);
  const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));
  const later = (callback, delay) => {
    const timer = window.setTimeout(() => {
      timers.delete(timer);
      if (!stopped) callback();
    }, delay);
    timers.add(timer);
  };
  const visibleCount = () => ghosts.filter((ghost) => ghost.visible).length;
  const baseSize = () => clamp(Math.min(window.innerWidth, window.innerHeight) * 0.16, 46, 150);
  const randomPoint = (ghost) => {
    const padding = Math.min(ghost.size * 0.35, 24);
    return {
      x: random(padding, Math.max(padding, window.innerWidth - ghost.size - padding)),
      y: random(padding, Math.max(padding, window.innerHeight - ghost.size - padding)),
    };
  };
  const chooseTarget = (ghost) => {
    ghost.target = randomPoint(ghost);
    ghost.cruiseSpeed = random(24, 52) * (reducedMotion ? 0.55 : 1);
    ghost.turnRate = random(0.55, 1.05) * (reducedMotion ? 0.7 : 1);
  };
  const updateFacing = (ghost, direction) => {
    if (direction < -2) ghost.sprite.classList.add("ghost-sprite--left");
    else if (direction > 2) ghost.sprite.classList.remove("ghost-sprite--left");
  };
  const renameReferences = (svg, prefix) => {
    const nodes = [svg, ...svg.querySelectorAll("*")];
    const ids = new Map();
    nodes.forEach((node) => {
      if (node.id) ids.set(node.id, `${prefix}${node.id}`);
    });
    nodes.forEach((node) => {
      if (node.id) node.id = ids.get(node.id);
      Array.from(node.attributes).forEach((attribute) => {
        let value = attribute.value.replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${ids.get(id) || `${prefix}${id}`})`);
        if ((attribute.name === "href" || attribute.name === "xlink:href") && value.startsWith("#")) {
          const id = value.slice(1);
          value = `#${ids.get(id) || `${prefix}${id}`}`;
        }
        if (value !== attribute.value) node.setAttribute(attribute.name, value);
      });
    });
  };

  for (let index = 0; index < ghostCount; index += 1) {
    const element = document.createElement("span");
    const sprite = document.importNode(sourceSvg, true);
    const scale = random(0.7, 1.2);
    const size = baseSize() * scale;
    const ghost = {
      element,
      sprite,
      size,
      scale,
      visible: false,
      leaving: false,
      x: 0,
      y: 0,
      heading: random(0, Math.PI * 2),
      speed: random(20, 42),
      cruiseSpeed: 34,
      turnRate: random(0.55, 1.05),
      target: { x: 0, y: 0 },
      bobPhase: random(0, Math.PI * 2),
    };
    element.className = "ghost-float is-hidden";
    element.style.width = `${size}px`;
    element.style.setProperty("--ghost-opacity-instance", random(0.58, 0.96).toFixed(2));
    sprite.classList.add("ghost-sprite");
    renameReferences(sprite, `ghost-${index}-`);
    const wavePhase = random(0, 0.9);
    sprite.querySelectorAll(".wave").forEach((slice) => {
      const originalDelay = Number.parseFloat(slice.style.animationDelay) || 0;
      slice.style.animationDelay = `${(originalDelay - wavePhase).toFixed(3)}s`;
    });
    element.appendChild(sprite);
    field.appendChild(element);
    const start = randomPoint(ghost);
    ghost.x = start.x;
    ghost.y = start.y;
    chooseTarget(ghost);
    updateFacing(ghost, ghost.target.x - ghost.x);
    ghosts.push(ghost);
  }

  function scheduleLife(ghost) {
    later(() => {
      if (ghost.leaving) return;
      if (ghost.visible) {
        if (visibleCount() <= 1 || !hideGhost(ghost)) scheduleLife(ghost);
      } else {
        showGhost(ghost);
      }
    }, ghost.visible ? random(1800, 7200) : random(2000, 6000));
  }

  function hideGhost(ghost) {
    const steadyVisible = ghosts.filter((item) => item.visible && !item.leaving).length;
    if (!ghost.visible || ghost.leaving || steadyVisible <= 1) return false;
    ghost.leaving = true;
    ghost.element.classList.add("is-hidden");
    later(() => {
      ghost.visible = false;
      ghost.leaving = false;
      scheduleLife(ghost);
    }, fadeDuration);
    return true;
  }

  function showGhost(ghost) {
    if (ghost.visible) return;
    if (visibleCount() >= 4) {
      const candidates = ghosts.filter((item) => item.visible && !item.leaving && item !== ghost);
      if (candidates.length) hideGhost(candidates[Math.floor(Math.random() * candidates.length)]);
      later(() => showGhost(ghost), fadeDuration + 40);
      return;
    }
    const start = randomPoint(ghost);
    ghost.x = start.x;
    ghost.y = start.y;
    chooseTarget(ghost);
    updateFacing(ghost, ghost.target.x - ghost.x);
    ghost.visible = true;
    ghost.element.classList.remove("is-hidden");
    scheduleLife(ghost);
  }

  const shuffled = [...ghosts].sort(() => Math.random() - 0.5);
  const initialVisibleCount = Math.floor(random(1, 5));
  shuffled.slice(0, initialVisibleCount).forEach((ghost) => {
    ghost.visible = true;
    ghost.element.classList.remove("is-hidden");
    scheduleLife(ghost);
  });
  shuffled.slice(initialVisibleCount).forEach(scheduleLife);

  function animate(now) {
    const deltaTime = Math.min((now - previousFrame) / 1000, 0.05);
    previousFrame = now;
    ghosts.forEach((ghost) => {
      const dx = ghost.target.x - ghost.x;
      const dy = ghost.target.y - ghost.y;
      if (Math.hypot(dx, dy) < Math.max(24, ghost.size * 0.32)) chooseTarget(ghost);
      const desiredHeading = Math.atan2(ghost.target.y - ghost.y, ghost.target.x - ghost.x);
      const angleDelta = Math.atan2(Math.sin(desiredHeading - ghost.heading), Math.cos(desiredHeading - ghost.heading));
      ghost.heading += clamp(angleDelta, -ghost.turnRate * deltaTime, ghost.turnRate * deltaTime);
      ghost.speed += (ghost.cruiseSpeed - ghost.speed) * (1 - Math.exp(-1.5 * deltaTime));
      const velocityX = Math.cos(ghost.heading) * ghost.speed;
      const velocityY = Math.sin(ghost.heading) * ghost.speed;
      const maxX = Math.max(0, window.innerWidth - ghost.size);
      const maxY = Math.max(0, window.innerHeight - ghost.size);
      const edgeX = Math.min(6, maxX / 2);
      const edgeY = Math.min(6, maxY / 2);
      ghost.x = clamp(ghost.x + velocityX * deltaTime, edgeX, maxX - edgeX);
      ghost.y = clamp(ghost.y + velocityY * deltaTime, edgeY, maxY - edgeY);
      if ((ghost.x === edgeX && velocityX < 0) || (ghost.x === maxX - edgeX && velocityX > 0) ||
          (ghost.y === edgeY && velocityY < 0) || (ghost.y === maxY - edgeY && velocityY > 0)) chooseTarget(ghost);
      updateFacing(ghost, velocityX);
      const bob = Math.sin(now * 0.0024 + ghost.bobPhase) * (reducedMotion ? 0 : 5);
      ghost.element.style.transform = `translate3d(${ghost.x.toFixed(2)}px,${(ghost.y + bob).toFixed(2)}px,0)`;
    });
    animationFrame = window.requestAnimationFrame(animate);
  }
  animationFrame = window.requestAnimationFrame(animate);
  const resize = () => ghosts.forEach((ghost) => {
    ghost.size = baseSize() * ghost.scale;
    ghost.element.style.width = `${ghost.size}px`;
    const maxX = Math.max(0, window.innerWidth - ghost.size);
    const maxY = Math.max(0, window.innerHeight - ghost.size);
    const edgeX = Math.min(6, maxX / 2);
    const edgeY = Math.min(6, maxY / 2);
    ghost.x = clamp(ghost.x, edgeX, maxX - edgeX);
    ghost.y = clamp(ghost.y, edgeY, maxY - edgeY);
    chooseTarget(ghost);
  });
  window.addEventListener("resize", resize);

  return () => {
    stopped = true;
    window.cancelAnimationFrame(animationFrame);
    window.removeEventListener("resize", resize);
    timers.forEach((timer) => window.clearTimeout(timer));
    field.replaceChildren();
  };
}

function mountSnow(canvas) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const styles = getComputedStyle(canvas);
  const readNumber = (name) => Number.parseFloat(styles.getPropertyValue(name));
  const color = styles.getPropertyValue("--snow-color").trim();
  const density = readNumber("--snow-density");
  const maxCount = readNumber("--snow-max-count");
  const sizeMin = readNumber("--snow-size-min");
  const sizeMax = readNumber("--snow-size-max");
  const speedMin = readNumber("--snow-speed-min");
  const speedMax = readNumber("--snow-speed-max");
  const drift = readNumber("--snow-drift");
  const opacity = readNumber("--snow-opacity");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const random = (minimum, maximum) => minimum + Math.random() * (maximum - minimum);
  let width = 0;
  let height = 0;
  let flakes = [];
  let frame = 0;
  let previousFrame = performance.now();
  let stopped = false;

  const draw = (now = 0, deltaTime = 0) => {
    context.clearRect(0, 0, width, height);
    flakes.forEach((flake) => {
      if (!reducedMotion) {
        flake.y += flake.speed * deltaTime;
        flake.x += flake.wind * deltaTime;
        if (flake.y > height + flake.radius) {
          flake.y = -flake.radius;
          flake.x = random(0, width);
        }
        if (flake.x < -flake.radius) flake.x = width + flake.radius;
        if (flake.x > width + flake.radius) flake.x = -flake.radius;
      }
      const sway = reducedMotion ? 0 : Math.sin(now * 0.0007 + flake.phase) * drift;
      context.globalAlpha = opacity * flake.depth;
      context.beginPath();
      context.arc(flake.x + sway, flake.y, flake.radius, 0, Math.PI * 2);
      context.fillStyle = color;
      context.fill();
    });
    context.globalAlpha = 1;
  };

  const resize = () => {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    const count = Math.min(maxCount, Math.max(28, Math.round(width * height * density)));
    flakes = Array.from({ length: count }, () => ({
      x: random(0, width),
      y: random(0, height),
      radius: random(sizeMin, sizeMax),
      speed: random(speedMin, speedMax),
      wind: random(-2, 2),
      phase: random(0, Math.PI * 2),
      depth: random(0.35, 0.9),
    }));
    draw();
  };

  const animate = (now) => {
    if (stopped) return;
    const deltaTime = Math.min((now - previousFrame) / 1000, 0.05);
    previousFrame = now;
    draw(now, deltaTime);
    frame = window.requestAnimationFrame(animate);
  };

  resize();
  if (!reducedMotion) frame = window.requestAnimationFrame(animate);
  window.addEventListener("resize", resize);
  return () => {
    stopped = true;
    window.cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    context.clearRect(0, 0, width, height);
  };
}

function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isEntering, setIsEntering] = useState(false);
  const [introReady, setIntroReady] = useState(false);
  const [introProgress, setIntroProgress] = useState(0);
  const [aboutVisible, setAboutVisible] = useState(false);
  const [workVisible, setWorkVisible] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0].id);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [activeType, setActiveType] = useState("All projects");
  const [filterOpen, setFilterOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const ghostFieldRef = useRef(null);
  const snowFieldRef = useRef(null);
  const aboutPanelRef = useRef(null);
  const workSectionRef = useRef(null);
  const resumeModalRef = useRef(null);
  const descriptionRef = useRef(null);
  useEffect(() => {
    let cancelled = false;
    const introImages = [...document.querySelectorAll(".intro-screen img")];
    let decoded = 0;
    Promise.all(introImages.map((image) => image.decode().catch(() => {}).then(() => {
      decoded += 1;
      if (!cancelled) setIntroProgress(Math.round((decoded / introImages.length) * 100));
    }))).then(() => {
      if (!cancelled) {
        setIntroProgress(100);
        setIntroReady(true);
      }
    });
    return () => { cancelled = true; };
  }, []);
  useEffect(() => {
    if (hasEntered) return;
    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, [hasEntered]);
  useEffect(() => {
    if (!hasEntered || !ghostFieldRef.current) return;
    return mountGhosts(ghostFieldRef.current);
  }, [hasEntered]);
  useEffect(() => {
    if (!snowFieldRef.current) return;
    return mountSnow(snowFieldRef.current);
  }, []);
  useEffect(() => {
    const aboutPanel = aboutPanelRef.current;
    if (!hasEntered || !aboutPanel) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setAboutVisible(true);
      observer.unobserve(aboutPanel);
    }, { threshold: 0.15 });
    observer.observe(aboutPanel);
    return () => observer.disconnect();
  }, [hasEntered]);
  useEffect(() => {
    const workSection = workSectionRef.current;
    if (!hasEntered || !workSection) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setWorkVisible(true);
      observer.unobserve(workSection);
    }, { threshold: 0.12 });
    observer.observe(workSection);
    return () => observer.disconnect();
  }, [hasEntered]);
  useEffect(() => {
    setDescriptionExpanded(false);
    if (descriptionRef.current) descriptionRef.current.scrollTop = 0;
  }, [selectedProjectId]);
  useEffect(() => {
    const dialog = resumeModalRef.current;
    if (!dialog) return;
    if (resumeModalOpen) {
      const root = document.documentElement;
      const body = document.body;
      const previousRootOverflow = root.style.overflow;
      const previousBodyOverflow = body.style.overflow;
      root.style.overflow = "hidden";
      body.style.overflow = "hidden";
      if (!dialog.open) dialog.showModal();
      return () => {
        root.style.overflow = previousRootOverflow;
        body.style.overflow = previousBodyOverflow;
      };
    }
    if (!resumeModalOpen && dialog.open) dialog.close();
  }, [resumeModalOpen]);
  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId,
  );
  const displayedProjects = projects.filter(
    (project) => activeType === "All projects" || project.type === activeType,
  );

  function chooseProjectType(type) {
    const matchingProjects = projects.filter(
      (project) => type === "All projects" || project.type === type,
    );
    setActiveType(type);
    if (!matchingProjects.some((project) => project.id === selectedProjectId)) {
      setSelectedProjectId(matchingProjects[0].id);
    }
    setFilterOpen(false);
  }
  return (
    <>
      {!hasEntered && (
        <section
          class={`intro-screen${isEntering ? " intro-screen--entering" : ""}`}
          aria-label="Portfolio title screen"
          aria-busy={!introReady}
          onClick={() => {
            if (introReady) setIsEntering(true);
          }}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) setHasEntered(true);
          }}
        >
          <img
            class="game-menu__backdrop"
            src={ThroneBg}
            alt=""
            aria-hidden="true"
            decoding="async"
            fetchpriority="high"
          />
          <div class="game-menu__veil" aria-hidden="true" />
          <img
            class="game-menu__portrait"
            src={MeSitting}
            alt=""
            aria-hidden="true"
            decoding="async"
            fetchpriority="high"
          />
          <div class="intro-screen__title">
            <p>SOFTWARE DEVELOPER</p>
            <h1>
              Israel<span>.</span>
            </h1>
          </div>
          <div class="intro-screen__enter">
            {introReady ? (
              <>
                Click anywhere to enter portfolio
                <span>CLICK TO CONTINUE</span>
              </>
            ) : (
              <div class="intro-screen__loading" role="status" aria-live="polite">
                <div class="intro-screen__loading-label">
                  <span>LOADING PORTFOLIO</span>
                  <span>{introProgress}%</span>
                </div>
                <div
                  class="intro-screen__progress"
                  role="progressbar"
                  aria-label="Loading portfolio images"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow={introProgress}
                >
                  <span style={{ width: `${introProgress}%` }} />
                </div>
              </div>
            )}
          </div>
        </section>
      )}
      <div class="site-shell" hidden={!hasEntered}>
      <main class="portfolio">
        <section class="game-menu" id="home" aria-label="Portfolio home">
          <img
            class="game-menu__backdrop"
            src={ThroneBg}
            alt=""
            aria-hidden="true"
          />
          <div class="game-menu__veil" aria-hidden="true" />
          <img
            class="game-menu__portrait"
            src={MeSitting}
            alt="Israel seated in an illustrated throne"
          />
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
        <section class="about-panel" id="about" aria-labelledby="about-title" ref={aboutPanelRef}>
          <div class={`about-panel__inner${aboutVisible ? " about-panel__inner--visible" : ""}`}>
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
                      <Database aria-hidden="true" /> Back end
                    </h4>
                    <ul>
                      <li>Firebase Auth</li>
                      <li>Firestore</li>
                    </ul>
                  </article>
                  <article class="skill-group">
                    <h4>
                      <Palette aria-hidden="true" /> Design
                    </h4>
                    <ul>
                      <li>Figma</li>
                    </ul>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section class="work-section" id="work" aria-labelledby="work-title" ref={workSectionRef}>
          <div class={`work-section__inner${workVisible ? " work-section__inner--visible" : ""}`}>
            <header class="work-section__heading">
              <h2 id="work-title">
                Selected work<span>.</span>
              </h2>
            </header>
            <div class="work-layout">
              <nav
                class={`work-collection${collectionOpen ? " work-collection--open" : ""}`}
                aria-label="Project collections"
              >
                <h3 class="work-collection__heading">Project collections</h3>
                <button
                  class="work-collection__toggle"
                  type="button"
                  aria-expanded={collectionOpen}
                  aria-controls="work-collection-list"
                  onClick={() => setCollectionOpen((open) => !open)}
                >
                  Project collections
                  <ChevronDown aria-hidden="true" />
                </button>
                <div class="work-collection__list" id="work-collection-list">
                  {displayedProjects.map((project) => (
                    <button
                      class={`work-collection__item${selectedProjectId === project.id ? " work-collection__item--active" : ""}`}
                      type="button"
                      aria-label={`Select ${project.name}`}
                      aria-pressed={selectedProjectId === project.id}
                      onClick={() => {
                        setSelectedProjectId(project.id);
                        setCollectionOpen(false);
                      }}
                      key={project.id}
                    >
                      <img
                        class="work-collection__thumbnail"
                        src={project.icon}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                      />
                    </button>
                  ))}
                  {Array.from({ length: 20 }, (_, index) => (
                    <div
                      class="work-collection__item work-collection__item--placeholder"
                      aria-hidden="true"
                      key={`future-project-${index}`}
                    />
                  ))}
                </div>
                <div
                  class="work-sort"
                  role="group"
                  aria-label="Filter project collection"
                >
                  <div class="work-filter">
                    <button
                      class="work-sort__filter"
                      type="button"
                      aria-label="Filter projects"
                      aria-expanded={filterOpen}
                      aria-controls="work-filter-options"
                      onClick={() => setFilterOpen(!filterOpen)}
                    >
                      <Filter aria-hidden="true" />
                    </button>
                    {filterOpen && (
                      <div
                        class="work-filter__options"
                        id="work-filter-options"
                        role="group"
                        aria-label="Project types"
                      >
                        {["All projects", ...projectTypes].map((type) => (
                          <button
                            class={
                              activeType === type
                                ? "work-filter__option work-filter__option--active"
                                : "work-filter__option"
                            }
                            type="button"
                            aria-pressed={activeType === type}
                            onClick={() => chooseProjectType(type)}
                            key={type}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div class="work-sort__control">
                    <span>{activeType}</span>
                  </div>
                </div>
              </nav>
              <figure
                class="work-preview"
                aria-label={`Browser preview for ${selectedProject.name}`}
              >
                <div class="work-preview__browser">
                  <div class="work-preview__tabbar" aria-hidden="true">
                    <span class="work-preview__tab">
                      <span>{selectedProject.name}</span>
                      <X />
                    </span>
                  </div>
                  <div class="work-preview__toolbar" aria-hidden="true">
                    <span class="work-preview__browser-controls">
                      <ChevronLeft />
                      <ChevronRight />
                      <RotateCw />
                    </span>
                    <span class="work-preview__address">
                      <LockKeyhole />
                      <span>{selectedProject.liveUrl || "preview.local"}</span>
                    </span>
                  </div>
                  <div class="work-preview__screen">
                    {selectedProject.previewImage ? (
                      <img
                        class="work-preview__media"
                        src={selectedProject.previewImage}
                        alt={`${selectedProject.name} website preview`}
                      />
                    ) : selectedProject.previewUrl ? (
                      <iframe
                        class="work-preview__media"
                        src={selectedProject.previewUrl}
                        title={`${selectedProject.name} website preview`}
                        loading="lazy"
                      />
                    ) : (
                      <div class="work-preview__empty">
                        <span>{selectedProject.name}</span>
                        <p>Add a screenshot or live preview URL here.</p>
                      </div>
                    )}
                  </div>
                </div>
              </figure>
              <article class="work-details" aria-live="polite">
                <section class="work-details__group">
                  <h3>Tech stack used in here</h3>
                  <ul class="work-details__stack">
                    {selectedProject.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </section>
                <section class="work-details__group">
                  <h3>Project details on here</h3>
                  <p class="work-details__category">{selectedProject.category}</p>
                  <p ref={descriptionRef} class={`work-details__description${descriptionExpanded ? " work-details__description--expanded" : ""}`}>
                    {selectedProject.description}
                  </p>
                  {selectedProject.description.length >= projects[0].description.length && (
                    <button
                      class="work-details__more"
                      type="button"
                      aria-expanded={descriptionExpanded}
                      onClick={() => setDescriptionExpanded((expanded) => !expanded)}
                    >
                      {descriptionExpanded ? "See less" : "See more"}
                    </button>
                  )}
                </section>
                <div class="work-details__actions" aria-label="Project links">
                  {selectedProject.liveUrl ? (
                    <a
                      class="work-action"
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit site <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : (
                    <button class="work-action" type="button" disabled>
                      Visit site <ArrowUpRight aria-hidden="true" />
                    </button>
                  )}
                  {selectedProject.githubUrl ? (
                    <a
                      class="work-action work-action--quiet"
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            </div>
          </div>
        </section>
        <section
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
        <dialog
          class="resume-modal"
          ref={resumeModalRef}
          aria-labelledby="resume-modal-title"
          onClose={() => setResumeModalOpen(false)}
          onCancel={() => setResumeModalOpen(false)}
          onClick={(event) => {
            if (event.target === resumeModalRef.current)
              setResumeModalOpen(false);
          }}
        >
          <img
            class="resume-modal__template"
            src={ModalTemplate}
            alt=""
            aria-hidden="true"
          />
          <div class="resume-modal__content">
            <header class="resume-modal__heading">
              <div>
                <p>RESUME ACCESS</p>
                <h2 id="resume-modal-title">Unlock Premium Features</h2>
                <span>Choose a plan to access my resume.</span>
              </div>
              <button
                class="resume-modal__close"
                type="button"
                aria-label="Close premium options"
                onClick={() => setResumeModalOpen(false)}
              >
                <X aria-hidden="true" />
              </button>
            </header>
            <div class="resume-modal__plans">
              <article class="resume-plan resume-plan--free">
                <p class="resume-plan__name">FREE</p>
                <p class="resume-plan__price">Free</p>
                <ul>
                  <li>
                    <Check aria-hidden="true" /> Direct email access
                  </li>
                  <li>
                    <Check aria-hidden="true" /> Project inquiries
                  </li>
                </ul>
                <a href={`mailto:${contactEmail}`}>
                  Email Me <ArrowUpRight aria-hidden="true" />
                </a>
              </article>
              <article class="resume-plan resume-plan--pro">
                <p class="resume-plan__name">PRO</p>
                <p class="resume-plan__price">$999</p>
                <ul>
                  <li>
                    <Check aria-hidden="true" /> Download portfolio
                  </li>
                  <li>
                    <Check aria-hidden="true" /> Resume PDF after subscription
                  </li>
                </ul>
                <a href={ResumePdf} download="VALIMENTO_ISRAEL.pdf">
                  Subscribe to PRO <ArrowUpRight aria-hidden="true" />
                </a>
              </article>
            </div>
          </div>
        </dialog>
      </main>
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
      <div class="ghost-field" ref={ghostFieldRef} aria-hidden="true" />
      <canvas class="snow-field" ref={snowFieldRef} aria-hidden="true" />
      </div>
    </>
  );
}

render(<App />, document.getElementById("app"));
