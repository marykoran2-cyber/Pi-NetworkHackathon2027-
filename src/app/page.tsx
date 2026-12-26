"use client";

import { useEffect, useState } from "react";

type PiUser = { username: string };
type PiApi = {
  init: (config: { version: string; sandbox?: boolean }) => void;
  authenticate: (
    scopes: string[],
    onIncompletePaymentFound: (payment: unknown) => void,
  ) => Promise<{ user: PiUser }>;
};

declare global {
  interface Window {
    Pi?: PiApi;
  }
}

const features = [
  ["01", "Discover", "Explore trusted apps, creators, and services across the Pi ecosystem."],
  ["02", "Connect", "One secure identity makes every interaction feel effortless."],
  ["03", "Create", "Build utility, share value, and grow with a global community."],
];

export default function Home() {
  const [piReady, setPiReady] = useState(false);
  const [username, setUsername] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initialize = () => {
      if (!window.Pi) return;
      window.Pi.init({
        version: "2.0",
        sandbox: window.location.hostname.includes("8434"),
      });
      setPiReady(true);
    };

    if (window.Pi) {
      initialize();
      return;
    }

    const script = document.querySelector<HTMLScriptElement>(
      'script[src="https://sdk.minepi.com/pi-sdk.js"]',
    );
    script?.addEventListener("load", initialize);
  }, []);

  async function connectWithPi() {
    setError(null);
    if (!window.Pi) {
      setError("Open Xpanse inside the Pi Browser to connect.");
      return;
    }

    try {
      const auth = await window.Pi.authenticate(
        ["username", "payments"],
        () => undefined,
      );
      setUsername(auth.user.username);
    } catch {
      setError("Pi authentication was cancelled or unavailable.");
    }
  }

  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#" aria-label="Xpanse home">
          <span className="brand-mark" aria-hidden="true">X</span>
          <span>XPANSE</span>
        </a>
        <button
          className="nav-button"
          type="button"
          onClick={connectWithPi}
          disabled={!piReady}
        >
          {username ? `@${username}` : piReady ? "Connect Pi" : "Loading Pi"}
        </button>
      </nav>

      <section className="hero">
        <div className="orb orb-one" aria-hidden="true" />
        <div className="orb orb-two" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow">THE PI ECOSYSTEM, UNIFIED</p>
          <h1>One place.<br /><span>Infinite possibility.</span></h1>
          <p className="hero-copy">
            Discover people, apps, and experiences shaping a more open,
            useful, and connected Pi Network.
          </p>
          <div className="hero-actions">
            <button className="primary-button" type="button" onClick={connectWithPi}>
              <span className="pi-symbol" aria-hidden="true">π</span>
              {username ? "Connected" : "Enter Xpanse"}
            </button>
            <a className="text-link" href="#explore">
              Explore the ecosystem <span aria-hidden="true">↓</span>
            </a>
          </div>
          {error && <p className="auth-message" role="alert">{error}</p>}
        </div>
      </section>

      <section className="explore" id="explore">
        <div className="section-heading">
          <p className="eyebrow dark">EXPLORE XPANSE</p>
          <h2>A universe built around you.</h2>
        </div>
        <div className="feature-grid">
          {features.map(([number, title, text]) => (
            <article className="feature-card" key={number}>
              <span className="feature-number">{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#">
          <span className="brand-mark" aria-hidden="true">X</span>
          <span>XPANSE</span>
        </a>
        <p>Built for the Pi ecosystem.</p>
      </footer>
    </main>
  );
}
