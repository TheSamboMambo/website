import React, { useEffect, useRef, useState } from 'react';
import { BrandMark, Button, Card, Divider } from './design-system';
import { openTallyForm } from './utils/tally';
import photoSam from './assets/photo_sam_2.jpeg';
import './App.css';

const TALLY_FORM_URL = import.meta.env.VITE_TALLY_FORM_URL;

// Edit or add your service bullet points below
const SERVICE_ITEMS = [
  'Targeted ad campaign setup and management',
  'Performance tracking and ongoing optimisation for cost per lead ',
];

// Edit or add your qualification checklist items below
const QUALIFICATION_ITEMS = [
  'Established business operating in South Africa',
  'Ready to invest between R4000 - R5000 towards marketing per month',
  'Capacity to handle an increase in client enquiries',
];

export default function App() {
  const [showSetupNotice, setShowSetupNotice] = useState(false);
  const [isSubmitted] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('submitted') === 'true';
  });
  const quadRef = useRef(null);
  const missionRef = useRef(null);
  const qualifyRef = useRef(null);

  useEffect(() => {
    const quad = quadRef.current;
    const mission = missionRef.current;
    const qualify = qualifyRef.current;
    if (!quad || !mission || !qualify) return;

    const SLANT = 88;
    const RIGHT_INSET_END = 18;

    const updateDiagonal = () => {
      const quadRect = quad.getBoundingClientRect();
      const missionRect = mission.getBoundingClientRect();
      const qualifyRect = qualify.getBoundingClientRect();
      const totalHeight = quadRect.height;
      if (totalHeight <= 0) return;

      const y1 = missionRect.bottom - quadRect.top;
      const y2 = qualifyRect.top - quadRect.top;

      const l1 = Math.round((SLANT * y1) / totalHeight);
      const l2 = Math.round((SLANT * y2) / totalHeight);
      const r1 = RIGHT_INSET_END + (SLANT - l1);
      const r2 = RIGHT_INSET_END + (SLANT - l2);

      quad.style.setProperty('--l1', `${l1}px`);
      quad.style.setProperty('--l2', `${l2}px`);
      quad.style.setProperty('--r1', `${r1}px`);
      quad.style.setProperty('--r2', `${r2}px`);
    };

    updateDiagonal();
    const observer = new ResizeObserver(updateDiagonal);
    observer.observe(quad);
    observer.observe(mission);
    observer.observe(qualify);
    return () => observer.disconnect();
  }, []);

  const handleBecomeClient = () => {
    const result = openTallyForm(TALLY_FORM_URL);
    if (!result.opened && result.reason === 'placeholder') {
      setShowSetupNotice(true);
    } else {
      setShowSetupNotice(false);
    }
  };

  return (
    <main className="nb-container stech-page">
      <header className="stech-header">
        <BrandMark prefix="S-" highlight="TECH" />
        <div className="stech-header__right">
          <div className="stech-header__identity">
            <h3>Samuel Schmutz</h3>
            <span className="stech-header__meta">Stellenbosch, ZA</span>
          </div>
          <img
            src={photoSam}
            alt="Samuel Schmutz — Founder of S-Tech"
            className="stech-header__avatar"
          />
        </div>
      </header>

      <Divider />

      <section className="stech-hero" aria-labelledby="hero-heading">
        <h1 id="hero-heading" className="nb-heading nb-heading--hero">
          Capture more of the market
        </h1>
        <p className="nb-copy stech-hero__lead">
          Targeted, scalable ad campaigns built to improve your business' visibility in South Africa
        </p>
      </section>

      <section
        ref={quadRef}
        className="stech-quad"
        aria-label="Mission, services, qualification, and client onboarding"
      >
        <div ref={missionRef} className="stech-trap stech-trap--top-left">
          <div className="stech-trap__frame">
            <div className="stech-trap__inner">
              <span className="nb-card__label nb-card__label--mint">Mission</span>
              <p className="nb-copy">
                Scale businesses in South Africa by connecting them
                with more of their clients. This can be done through ad campaigns that ensure more customers and engagement.
              </p>
            </div>
          </div>
        </div>

        <div className="stech-trap stech-trap--top-right">
          <div className="stech-trap__frame">
            <div className="stech-trap__inner">
              <span className="nb-card__label nb-card__label--lavender">My Service</span>
              <ul className="nb-copy stech-list">
                {SERVICE_ITEMS.map((item, index) => (
                  <li key={index} className="stech-list__item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div ref={qualifyRef} className="stech-trap stech-trap--bot-left">
          <div className="stech-trap__frame">
            <div className="stech-trap__inner">
              <span className="nb-card__label nb-card__label--yellow">
                Do You Qualify?
              </span>
              <ul className="nb-copy stech-checklist">
                {QUALIFICATION_ITEMS.map((item, index) => (
                  <li key={index} className="stech-checklist__item">
                    <span className="stech-checklist__box" aria-hidden="true">
                      &#10003;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="stech-trap stech-trap--bot-right">
          <div className="stech-trap__frame">
            <div className="stech-trap__inner stech-cta__panel">
              <div className="stech-cta__copy">
                <h2 className="stech-cta__title">Ready to scale your business?</h2>
                <p className="stech-cta__note">
                  Opens a short form to leave your details and I&apos;ll get back to you as soon as possible.
                </p>
              </div>
              <Button
                variant="lavender"
                size="lg"
                fullWidth
                className="stech-cta__action"
                onClick={handleBecomeClient}
              >
                Become a Client &rarr;
              </Button>
            </div>
          </div>
        </div>
      </section>

      {(isSubmitted || showSetupNotice) ? (
        <div className="stech-cta__notices">
          {isSubmitted ? (
            <div className="stech-cta__success" role="status">
              Thanks for reaching out! Your details have been submitted and I&apos;ll get back to you soon.
            </div>
          ) : null}

          {showSetupNotice ? (
            <div className="stech-cta__warning" role="status">
              Tally form URL is currently a placeholder. Set{' '}
              <code>VITE_TALLY_FORM_URL</code> in your <code>.env</code> file and
              restart the dev server to enable the live form.
            </div>
          ) : null}
        </div>
      ) : null}

      <Card label="About Me" labelTone="peach">
        <p className="nb-copy">
          I&apos;m a final-year Data Engineering student at Stellenbosch
          University, passionate about using technology, automation, and
          problem-solving to boost South Africa&apos;s private sector.
        </p>
      </Card>

      <footer className="stech-footer">
        <span>S-Tech</span>
        <span>Scalable Ad Campaigns &bull; South Africa</span>
      </footer>
    </main>
  );
}
