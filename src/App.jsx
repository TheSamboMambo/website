import React, { useEffect, useRef, useState } from 'react';
import { BrandMark, Button, Divider } from './design-system';
import { openTallyForm } from './utils/tally';
import photoSam from './assets/photo_sam_2.jpeg';
import './App.css';

const TALLY_FORM_URL = import.meta.env.VITE_TALLY_FORM_URL;

// ─────────────────────────────────────────────────────────────
// EDIT ALL TEXT HERE
// ─────────────────────────────────────────────────────────────

// Header
const BRAND_PREFIX = 'S-';
const BRAND_HIGHLIGHT = 'TECH';
const NAME = 'Samuel Schmutz';
const LOCATION = 'Stellenbosch, ZA';
const AVATAR_ALT = 'Samuel Schmutz — Founder of S-Tech';

// Hero
const HERO_HEADING = 'Capture the market';
const HERO_LEAD =
  "Targeted, scalable ad campaigns built to improve your business' visibility";
// Buttons
const CTA_BUTTON_TEXT = 'Become a Client \u2192';

// Mission
const MISSION_LABEL = 'Mission';
const MISSION_TEXT =
  'Play a pivitol role in scaling local businesses in South Africa by connecting them with more of their clients. This can be done through ad campaigns that target new potential customers and create more engagement.';

// Service
const SERVICE_LABEL = 'My Service';
const SERVICE_ITEMS = [
  'Targeted ad campaign setup and management',
  'Performance tracking and ongoing optimisation for cost per lead',
];

// Qualification
const QUALIFY_LABEL = 'Is this you?';
const QUALIFICATION_ITEMS = [
  'Established business operating in South Africa, looking to scale your business?',
  'Ready to invest between R4000 - R5000 towards marketing per month to reach your big dreams',
  'Capacity to handle an increase in client enquiries? When the process starts can you handle the increase in volume?',
];

// About Me
const ABOUT_LABEL = 'About Me';
const ABOUT_TEXT =
  "I'm a final-year Data Engineering student at Stellenbosch University, passionate about using technology, automation, and problem-solving to boost South Africa's private sector. \n\nRight now I would like to scale your business, fill out the form to become a client!";

// Bottom call to action
const CTA_TITLE = 'Ready to scale your business?';
const CTA_NOTE =
  "I will contact you to understand your business needs and create a plan for moving forward";

// Notices
const SUCCESS_NOTICE =
  "Thanks for reaching out! Your details have been submitted and I'll get back to you soon.";
const SETUP_NOTICE_BEFORE = 'Tally form URL is currently a placeholder. Set ';
const SETUP_NOTICE_CODE = 'VITE_TALLY_FORM_URL';
const SETUP_NOTICE_MIDDLE = ' in your ';
const SETUP_NOTICE_ENV = '.env';
const SETUP_NOTICE_AFTER = ' file and restart the dev server to enable the live form.';

// Footer
const FOOTER_LEFT = 'S-Tech';
const FOOTER_RIGHT = 'Scalable Ad Campaigns \u2022 South Africa';

// Aria labels
const HERO_ARIA = 'hero-heading';
const QUAD_ARIA = 'Mission, services, about me, and qualification';

// ─────────────────────────────────────────────────────────────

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
        <BrandMark prefix={BRAND_PREFIX} highlight={BRAND_HIGHLIGHT} />
        <div className="stech-header__right">
          <div className="stech-header__identity">
            <h3>{NAME}</h3>
            <span className="stech-header__meta">{LOCATION}</span>
          </div>
          <img src={photoSam} alt={AVATAR_ALT} className="stech-header__avatar" />
        </div>
      </header>

      <Divider />

      <section className="stech-hero" aria-labelledby={HERO_ARIA}>
        <div className="stech-hero__top">
          <h1 id={HERO_ARIA} className="nb-heading nb-heading--hero">
            {HERO_HEADING}
          </h1>
          <Button
            variant="lavender"
            size="lg"
            className="stech-hero__action"
            onClick={handleBecomeClient}
          >
            {CTA_BUTTON_TEXT}
          </Button>
        </div>
        <p className="nb-copy stech-hero__lead">{HERO_LEAD}</p>
      </section>

      <section ref={quadRef} className="stech-quad" aria-label={QUAD_ARIA}>
        <div ref={missionRef} className="stech-trap stech-trap--top-left">
          <div className="stech-trap__frame">
            <div className="stech-trap__inner">
              <span className="nb-card__label nb-card__label--mint">{MISSION_LABEL}</span>
              <p className="nb-copy">{MISSION_TEXT}</p>
            </div>
          </div>
        </div>

        <div className="stech-trap stech-trap--top-right">
          <div className="stech-trap__frame">
            <div className="stech-trap__inner">
              <span className="nb-card__label nb-card__label--lavender">{SERVICE_LABEL}</span>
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
              <span className="nb-card__label nb-card__label--yellow">{QUALIFY_LABEL}</span>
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
            <div className="stech-trap__inner">
              <span className="nb-card__label nb-card__label--peach">{ABOUT_LABEL}</span>
              <p className="nb-copy">{ABOUT_TEXT}</p>
            </div>
          </div>
        </div>
      </section>

      {(isSubmitted || showSetupNotice) ? (
        <div className="stech-cta__notices">
          {isSubmitted ? (
            <div className="stech-cta__success" role="status">
              {SUCCESS_NOTICE}
            </div>
          ) : null}

          {showSetupNotice ? (
            <div className="stech-cta__warning" role="status">
              {SETUP_NOTICE_BEFORE}
              <code>{SETUP_NOTICE_CODE}</code>
              {SETUP_NOTICE_MIDDLE}
              <code>{SETUP_NOTICE_ENV}</code>
              {SETUP_NOTICE_AFTER}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="stech-cta__panel stech-cta__panel--wide">
        <div className="stech-cta__copy">
          <h2 className="stech-cta__title">{CTA_TITLE}</h2>
          <p className="stech-cta__note">{CTA_NOTE}</p>
        </div>
        <Button
          variant="lavender"
          size="lg"
          className="stech-cta__action"
          onClick={handleBecomeClient}
        >
          {CTA_BUTTON_TEXT}
        </Button>
      </div>

      <footer className="stech-footer">
        <span>{FOOTER_LEFT}</span>
        <span>{FOOTER_RIGHT}</span>
      </footer>
    </main>
  );
}
