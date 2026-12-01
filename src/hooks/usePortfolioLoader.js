import { useEffect, useState } from "preact/hooks";

export default function usePortfolioLoader() {
  const [introReady, setIntroReady] = useState(false);
  const [introProgress, setIntroProgress] = useState(0);
  const [portfolioProgress, setPortfolioProgress] = useState(0);
  const [portfolioReady, setPortfolioReady] = useState(false);
  const [portfolioError, setPortfolioError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [PortfolioPage, setPortfolioPage] = useState(null);

  useEffect(() => {
    let cancelled = false;
    let readyTimer;
    const loadingStartedAt = performance.now();
    const introImages = [...document.querySelectorAll(".intro-screen img")];
    let loadedImages = 0;

    const waitForImage = (image) =>
      new Promise((resolve) => {
        let timeout;
        const finish = () => {
          window.clearTimeout(timeout);
          image.removeEventListener("load", finish);
          image.removeEventListener("error", finish);
          resolve();
        };

        if (image.complete) {
          finish();
          return;
        }

        image.addEventListener("load", finish, { once: true });
        image.addEventListener("error", finish, { once: true });
        timeout = window.setTimeout(finish, 5000);
      })
        .then(() => {
          if (typeof image.decode !== "function") return;
          return Promise.race([
            image.decode().catch(() => {}),
            new Promise((resolve) => window.setTimeout(resolve, 1500)),
          ]);
        })
        .then(() => {
          loadedImages += 1;
          if (!cancelled)
            setIntroProgress(
              Math.min(10, Math.round((loadedImages / introImages.length) * 10)),
            );
        });

    Promise.all(introImages.map(waitForImage)).then(() => {
      const remainingTime = Math.max(
        0,
        900 - (performance.now() - loadingStartedAt),
      );
      readyTimer = window.setTimeout(() => {
        if (cancelled) return;
        setIntroProgress(10);
        setIntroReady(true);
      }, remainingTime);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(readyTimer);
    };
  }, []);

  useEffect(() => {
    if (!introReady) return;
    let cancelled = false;
    setPortfolioError(false);
    setPortfolioProgress(10);

    async function loadPortfolio() {
      try {
        const portfolioModule = await import("../Portfolio.jsx");
        if (cancelled) return;
        await portfolioModule.preloadPortfolioAssets((progress) => {
          if (!cancelled)
            setPortfolioProgress(10 + Math.round(progress * 90));
        });
        if (cancelled) return;
        setPortfolioPage(() => portfolioModule.default);
        setPortfolioProgress(100);
        setPortfolioReady(true);
      } catch (error) {
        if (cancelled) return;
        console.error("Unable to load the portfolio", error);
        setPortfolioError(true);
      }
    }

    loadPortfolio();
    return () => {
      cancelled = true;
    };
  }, [introReady, retryCount]);

  function retryPortfolioLoad() {
    setPortfolioError(false);
    setRetryCount((count) => count + 1);
  }

  return {
    introReady,
    introProgress,
    portfolioProgress,
    portfolioReady,
    portfolioError,
    PortfolioPage,
    retryPortfolioLoad,
  };
}
