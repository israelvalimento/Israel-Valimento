import { render } from "preact";
import { useState } from "preact/hooks";
import { MeSitting, ThroneBg } from "./assets/imgs/index.js";
import usePageScrollLock from "./hooks/usePageScrollLock.js";
import usePortfolioLoader from "./hooks/usePortfolioLoader.js";
import "./index.css";

function App() {
  const [isEntering, setIsEntering] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const {
    introReady,
    introProgress,
    portfolioProgress,
    portfolioReady,
    portfolioError,
    PortfolioPage,
    retryPortfolioLoad,
  } = usePortfolioLoader();
  usePageScrollLock(!hasEntered);

  function enterPortfolio() {
    if (portfolioError) {
      retryPortfolioLoad();
      return;
    }
    if (!portfolioReady || isEntering) return;
    setIsEntering(true);
  }

  return (
    <>
      {!hasEntered && (
        <section
          class={`intro-screen${isEntering ? " intro-screen--entering" : ""}`}
          aria-label="Portfolio title screen"
          aria-busy={!portfolioReady}
          onClick={enterPortfolio}
          onAnimationEnd={(event) => {
            if (event.target !== event.currentTarget) return;
            setHasEntered(true);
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
            {!portfolioReady && !portfolioError ? (
              <LoadingProgress
                label="LOADING PORTFOLIO"
                progress={introReady ? portfolioProgress : introProgress}
              />
            ) : portfolioError ? (
              <>
                Could not load portfolio. Click to retry
                <span>RETRY</span>
              </>
            ) : (
              <>
                Click anywhere to enter portfolio
                <span>CLICK TO CONTINUE</span>
              </>
            )}
          </div>
        </section>
      )}
      {hasEntered && PortfolioPage && <PortfolioPage />}
    </>
  );
}

function LoadingProgress({ label, progress }) {
  return (
    <div class="intro-screen__loading" role="status" aria-live="polite">
      <div class="intro-screen__loading-label">
        <span>{label}</span>
        <span>{progress}%</span>
      </div>
      <div
        class="intro-screen__progress"
        role="progressbar"
        aria-label={label}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={progress}
      >
        <span style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

render(<App />, document.getElementById("app"));
