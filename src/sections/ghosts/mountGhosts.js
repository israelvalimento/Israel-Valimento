import GhostAnimatedSvg from '../../assets/template/GhostAnimated.svg?raw';

const ghostCount = 3;

export function mountGhosts(field) {
  const parser = new DOMParser();
  const svgDocument = parser.parseFromString(GhostAnimatedSvg, "image/svg+xml");
  const sourceSvg = svgDocument.documentElement;
  sourceSvg.querySelector("metadata")?.remove();
  const sourceStyle = sourceSvg.querySelector("style");
  if (sourceStyle) {
    sourceStyle.textContent = `.glow{fill:var(--color-ghost)}.wave{animation:wave .9s ease-in-out infinite}@keyframes wave{0%,100%{transform:translateY(calc(var(--a)*-1))}50%{transform:translateY(var(--a))}}@media(prefers-reduced-motion:reduce){.wave{animation:none!important}}`;
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const fadeDuration = 600;
  const ghosts = [];
  const timers = new Set();
  let animationFrame = 0;
  let previousFrame = performance.now();
  let stopped = false;
  const random = (minimum, maximum) =>
    minimum + Math.random() * (maximum - minimum);
  const clamp = (value, minimum, maximum) =>
    Math.max(minimum, Math.min(maximum, value));
  const later = (callback, delay) => {
    const timer = window.setTimeout(() => {
      timers.delete(timer);
      if (!stopped) callback();
    }, delay);
    timers.add(timer);
  };
  const visibleCount = () => ghosts.filter((ghost) => ghost.visible).length;
  const baseSize = () =>
    clamp(Math.min(window.innerWidth, window.innerHeight) * 0.16, 46, 150);
  const randomPoint = (ghost) => {
    const padding = Math.min(ghost.size * 0.35, 24);
    return {
      x: random(
        padding,
        Math.max(padding, window.innerWidth - ghost.size - padding),
      ),
      y: random(
        padding,
        Math.max(padding, window.innerHeight - ghost.size - padding),
      ),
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
        let value = attribute.value.replace(
          /url\(#([^)]+)\)/g,
          (_, id) => `url(#${ids.get(id) || `${prefix}${id}`})`,
        );
        if (
          (attribute.name === "href" || attribute.name === "xlink:href") &&
          value.startsWith("#")
        ) {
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
    element.style.setProperty(
      "--ghost-opacity-instance",
      random(0.58, 0.96).toFixed(2),
    );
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
    later(
      () => {
        if (ghost.leaving) return;
        if (ghost.visible) {
          if (visibleCount() <= 1 || !hideGhost(ghost)) scheduleLife(ghost);
        } else {
          showGhost(ghost);
        }
      },
      ghost.visible ? random(1800, 7200) : random(2000, 6000),
    );
  }

  function hideGhost(ghost) {
    const steadyVisible = ghosts.filter(
      (item) => item.visible && !item.leaving,
    ).length;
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
      const candidates = ghosts.filter(
        (item) => item.visible && !item.leaving && item !== ghost,
      );
      if (candidates.length)
        hideGhost(candidates[Math.floor(Math.random() * candidates.length)]);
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
      if (Math.hypot(dx, dy) < Math.max(24, ghost.size * 0.32))
        chooseTarget(ghost);
      const desiredHeading = Math.atan2(
        ghost.target.y - ghost.y,
        ghost.target.x - ghost.x,
      );
      const angleDelta = Math.atan2(
        Math.sin(desiredHeading - ghost.heading),
        Math.cos(desiredHeading - ghost.heading),
      );
      ghost.heading += clamp(
        angleDelta,
        -ghost.turnRate * deltaTime,
        ghost.turnRate * deltaTime,
      );
      ghost.speed +=
        (ghost.cruiseSpeed - ghost.speed) * (1 - Math.exp(-1.5 * deltaTime));
      const velocityX = Math.cos(ghost.heading) * ghost.speed;
      const velocityY = Math.sin(ghost.heading) * ghost.speed;
      const maxX = Math.max(0, window.innerWidth - ghost.size);
      const maxY = Math.max(0, window.innerHeight - ghost.size);
      const edgeX = Math.min(6, maxX / 2);
      const edgeY = Math.min(6, maxY / 2);
      ghost.x = clamp(ghost.x + velocityX * deltaTime, edgeX, maxX - edgeX);
      ghost.y = clamp(ghost.y + velocityY * deltaTime, edgeY, maxY - edgeY);
      if (
        (ghost.x === edgeX && velocityX < 0) ||
        (ghost.x === maxX - edgeX && velocityX > 0) ||
        (ghost.y === edgeY && velocityY < 0) ||
        (ghost.y === maxY - edgeY && velocityY > 0)
      )
        chooseTarget(ghost);
      updateFacing(ghost, velocityX);
      const bob =
        Math.sin(now * 0.0024 + ghost.bobPhase) * (reducedMotion ? 0 : 5);
      ghost.element.style.transform = `translate3d(${ghost.x.toFixed(2)}px,${(ghost.y + bob).toFixed(2)}px,0)`;
    });
    animationFrame = window.requestAnimationFrame(animate);
  }
  animationFrame = window.requestAnimationFrame(animate);
  const resize = () =>
    ghosts.forEach((ghost) => {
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

