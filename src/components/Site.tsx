"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { content, type Locale } from "@/content";
import { mediaByDirection, storyMedia, type MediaItem } from "@/media";

function CopyValue({ label, value, copyLabel, copiedLabel }: { label: string; value: string; copyLabel: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="account-row">
      <span className="account-label">{label}</span>
      <code className="account-value">{value}</code>
      <button className="copy-button" type="button" onClick={copy} aria-label={`${copyLabel}: ${label}`}>
        {copied ? copiedLabel : copyLabel}
      </button>
    </div>
  );
}

function MediaGallery({ items, locale }: { items: MediaItem[]; locale: Locale }) {
  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<MediaItem | null>(null);

  useEffect(() => {
    if (!active) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [active]);

  const moveRail = (direction: -1 | 1) => {
    railRef.current?.scrollBy({ left: direction * 360, behavior: "smooth" });
  };

  const closeLabel = locale === "uk" ? "Закрити" : "Close";

  return (
    <>
      <div className="media-shell">
        <button className="media-arrow media-arrow-prev" type="button" onClick={() => moveRail(-1)} aria-label={locale === "uk" ? "Попередні медіа" : "Previous media"}>←</button>
        <div className="media-rail" ref={railRef}>
          {items.map((item, index) => (
            <button
              className="media-card"
              type="button"
              key={`${item.src}-${index}`}
              onClick={() => setActive(item)}
              aria-label={`${locale === "uk" ? "Збільшити" : "Expand"}: ${locale === "uk" ? item.altUk : item.altEn}`}
            >
              {item.type === "image" ? (
                <Image src={item.src} alt={locale === "uk" ? item.altUk : item.altEn} fill sizes="(max-width: 700px) 82vw, 360px" />
              ) : (
                <>
                  <video src={item.src} poster={item.poster} muted preload="metadata" playsInline />
                  <span className="video-mark" aria-hidden="true">▶</span>
                </>
              )}
            </button>
          ))}
        </div>
        <button className="media-arrow media-arrow-next" type="button" onClick={() => moveRail(1)} aria-label={locale === "uk" ? "Наступні медіа" : "Next media"}>→</button>
      </div>

      {active && (
        <div className="media-modal" role="dialog" aria-modal="true" aria-label={locale === "uk" ? "Збільшений перегляд медіа" : "Expanded media view"} onMouseDown={(event) => {
          if (event.target === event.currentTarget) setActive(null);
        }}>
          <button className="modal-close" type="button" onClick={() => setActive(null)} autoFocus aria-label={closeLabel}>×</button>
          {active.type === "image" ? (
            <Image className="modal-media" src={active.src} alt={locale === "uk" ? active.altUk : active.altEn} width={1600} height={1200} sizes="90vw" />
          ) : (
            <video className="modal-media" src={active.src} poster={active.poster} controls autoPlay playsInline aria-label={locale === "uk" ? active.altUk : active.altEn} />
          )}
        </div>
      )}
    </>
  );
}

export function Site({ locale }: { locale: Locale }) {
  const t = content[locale];
  const otherLocale = locale === "uk" ? "en" : "uk";
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const navItems = [
    ["#about", t.nav.about],
    ["#directions", t.nav.directions],
    ["#story", t.nav.story],
    ["#support", t.nav.support],
    ["#contact", t.nav.contact],
  ] as const;

  return (
    <>
      <a className="skip-link" href="#main">{locale === "uk" ? "Перейти до змісту" : "Skip to content"}</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href={`/${locale}`} aria-label={t.name}>
            <Image src="/logo.png" alt="" width={68} height={84} priority />
            <span>{t.name}</span>
          </a>
          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="main-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (locale === "uk" ? "Закрити" : "Close") : (locale === "uk" ? "Меню" : "Menu")}
          </button>
          <nav id="main-menu" className={`main-menu${menuOpen ? " is-open" : ""}`} aria-label={locale === "uk" ? "Головна навігація" : "Main navigation"}>
            {navItems.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </nav>
          <a className="language-link" href={`/${otherLocale}`} lang={otherLocale} aria-label={locale === "uk" ? "English" : "Українська"}>
            {t.switchLabel}
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1 id="hero-title">{t.hero.title}</h1>
            <p className="hero-text">{t.hero.text}</p>
            <a className="primary-button" href="#directions">{t.hero.directions}</a>
          </div>
        </section>

        <section className="section" id="about" aria-labelledby="about-title">
          <div className="section-inner split-layout">
            <div>
              <p className="section-kicker">01</p>
              <h2 id="about-title">{t.about.title}</h2>
            </div>
            <div className="body-copy">
              <p className="lead">{t.about.intro}</p>
              {t.about.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>

        <section className="section section-muted" id="directions" aria-labelledby="directions-title">
          <div className="section-inner">
            <p className="section-kicker">02</p>
            <h2 id="directions-title">{t.directions.title}</h2>
            <div className="direction-list">
              {[
                { direction: t.directions.military, key: "military" as const },
                { direction: t.directions.youth, key: "youth" as const },
                { direction: t.directions.children, key: "children" as const },
              ].map(({ direction, key }, index) => (
                <article className="direction" key={direction.title}>
                  <div className="direction-copy">
                    <span className="direction-number">0{index + 1}</span>
                    <h3>{direction.title}</h3>
                    <p>{direction.text}</p>
                    <details>
                      <summary>{t.readMore}</summary>
                      {direction.full.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </details>
                  </div>
                  <MediaGallery items={mediaByDirection[key]} locale={locale} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="story" aria-labelledby="story-title">
          <div className="section-inner split-layout">
            <div>
              <p className="section-kicker">03</p>
              <h2 id="story-title">{t.story.title}</h2>
            </div>
            <div className="story-copy">
              <article className="body-copy">
                <p className="lead">{t.story.intro}</p>
                <details>
                  <summary>{t.readMore}</summary>
                  {t.story.full.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </details>
              </article>
              <MediaGallery items={storyMedia} locale={locale} />
            </div>
          </div>
        </section>

        <section className="section support-section" id="support" aria-labelledby="support-title">
          <div className="section-inner support-inner">
            <p className="section-kicker">04</p>
            <h2 id="support-title">{t.support.title}</h2>
            <div className="support-copy">
              {t.support.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>

            <div className="support-grid">
              <article className="support-card support-card-accent">
                <h3>{t.support.bank.title}</h3>
                <p className="support-note">{t.support.bank.note}</p>
                <a className="primary-button support-button" href={t.support.bank.url} target="_blank" rel="noopener noreferrer">
                  {t.support.bank.urlLabel}
                </a>
                <CopyValue
                  label={t.support.bank.cardLabel}
                  value={t.support.bank.card}
                  copyLabel={t.support.copy}
                  copiedLabel={t.support.copied}
                />
              </article>

              <article className="support-card">
                <h3>{t.support.usd.title}</h3>
                {t.support.usd.accounts.map((account) => (
                  <CopyValue
                    key={account.value}
                    label={account.label}
                    value={account.value}
                    copyLabel={t.support.copy}
                    copiedLabel={t.support.copied}
                  />
                ))}
                <p className="support-receiver">
                  <span>{t.support.usd.receiverLabel}</span>
                  {t.support.usd.receiver}
                </p>
              </article>

              <article className="support-card support-card-wide">
                <h3>{t.support.eur.title}</h3>
                <p className="support-note">{t.support.eur.note}</p>
                <div className="support-options">
                  {t.support.eur.options.map((option) => (
                    <div className="support-option" key={option.name}>
                      <p className="support-option-name">{option.name}</p>
                      {option.accounts.map((account) => (
                        <CopyValue
                          key={`${option.name}-${account.value}`}
                          label={account.label}
                          value={account.value}
                          copyLabel={t.support.copy}
                          copiedLabel={t.support.copied}
                        />
                      ))}
                    </div>
                  ))}
                </div>
                <p className="support-receiver">
                  <span>{t.support.eur.receiverLabel}</span>
                  {t.support.eur.receiver}
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-title">
          <div className="section-inner split-layout">
            <div>
              <p className="section-kicker">05</p>
              <h2 id="contact-title">{t.contact.title}</h2>
            </div>
            <div className="contact-copy">
              <p className="lead">{t.contact.text}</p>
              <ul className="contact-list">
                {t.contact.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      <span className="contact-label">{link.label}</span>
                      <span className="contact-handle">{link.handle}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`tel:${t.contact.phone}`}>
                    <span className="contact-label">{t.contact.phoneLabel}</span>
                    <span className="contact-handle">{t.contact.phone}</span>
                  </a>
                </li>
                <li>
                  <a href={t.contact.whatsapp} target="_blank" rel="noopener noreferrer">
                    <span className="contact-label">{t.contact.whatsappLabel}</span>
                    <span className="contact-handle">{t.contact.phone}</span>
                  </a>
                </li>
              </ul>
              <div className="contact-qr">
                <p className="contact-qr-title">{t.contact.qrTitle}</p>
                <div className="contact-qr-grid">
                  {t.contact.qr.map((item) => (
                    <figure key={item.src}>
                      <Image src={item.src} alt={item.alt} width={320} height={320} sizes="(max-width: 700px) 40vw, 160px" />
                      <figcaption>{item.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span>{t.footer}</span>
          <nav aria-label={locale === "uk" ? "Навігація підвалу" : "Footer navigation"}>
            {navItems.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a href={`/${otherLocale}`} lang={otherLocale}>{t.switchLabel}</a>
        </div>
      </footer>
    </>
  );
}
