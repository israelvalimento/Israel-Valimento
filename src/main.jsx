import { render } from "preact";
import { useEffect, useState } from "preact/hooks";
import { MeSitting, ThroneBg } from "./assets/imgs/index.js";
import Picture from "./components/Picture.jsx";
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

  useEffect(() => {
    if (portfolioReady && !isEntering) setIsEntering(true);
  }, [portfolioReady, isEntering]);

  return (
    <>
      {!hasEntered && (
        <section
          class={`intro-screen${isEntering ? " intro-screen--entering" : ""}`}
          aria-label="Portfolio title screen"
          aria-busy={!portfolioReady}
          onAnimationEnd={(event) => {
            if (event.target !== event.currentTarget) return;
            setHasEntered(true);
          }}
        >
          <Picture
            className="game-menu__backdrop"
            src={ThroneBg}
            alt=""
            aria-hidden="true"
            width={2576}
            height={1390}
          />
          <div class="game-menu__veil" aria-hidden="true" />
          <Picture
            className="game-menu__portrait"
            src={MeSitting}
            alt=""
            aria-hidden="true"
            width={1800}
            height={1800}
            priority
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
              <button
                class="intro-screen__retry"
                type="button"
                onClick={retryPortfolioLoad}
              >
                Could not load portfolio. Try again
              </button>
            ) : (
              <LoadingProgress label="ENTERING PORTFOLIO" progress={100} />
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
