import { useEffect, useState } from "react";
import ConsultForm from "./ConsultForm.jsx";
import { copy, pageTitle } from "./copy.js";
import InnerPage from "./InnerPage.jsx";
import { useLang } from "./lang.jsx";
import { field, levels, ranks, regions, schools, visas } from "./schools.js";
import { staff } from "./staff.js";

const PHONE = "0928188811";
const PHONE_LABEL = "0928 188 811";
const EMAIL = "m4uvina@gmail.com";
const ZALO = "https://zalo.me/0928188811";

const offerImages = ["/svc-1.jpg", "/svc-2.jpg", "/svc-3.jpg", "/svc-4.jpg", "/svc-5.jpg", "/svc-6.jpg"];

const featuredMeta = {
  date: "10/06/2026",
  image: "/kyket-1.jpg",
  href: "/tin-tuc/ky-ket-nacentech",
};

const newsMeta = [
  { date: "17/12/2026", image: "/news/safezone-1.jpg", href: "/tin-tuc/safezone-2026" },
  { date: "16/12/2026", image: "/ninhbinh-1.jpg", href: "/tin-tuc/lam-viec-ninh-binh" },
  { date: "13/12/2026", image: "/techfest-1.jpg", href: "/tin-tuc/techfest-2026" },
  { date: "10/12/2026", image: "/news-scholarship.jpg", href: "/tin-tuc/hoc-bong-2026" },
  { date: "08/12/2026", image: "/news-visa.jpg", href: "/tin-tuc/visa-2026" },
];

const slides = [
  { src: "/hero.jpg" },
  { src: "/why.jpg", focus: "center 74%" },
];

const partners = ["yonsei", "hanyang", "snu", "chungang", "sookmyung", "seoultech", "donga", "kyonggi"].map((id) => schools.find((school) => school.id === id));

function Splash() {
  const { lang } = useLang();
  const t = copy[lang];
  const [phase, setPhase] = useState("on");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = reduce ? 250 : 1800;
    const fade = window.setTimeout(() => setPhase("out"), hold);
    const done = window.setTimeout(() => setPhase("off"), hold + (reduce ? 0 : 450));
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(done);
    };
  }, []);

  if (phase === "off") return null;

  return (
    <div className={phase === "out" ? "splash is-out" : "splash"} role="status" aria-live="polite">
      <svg className="splash-blossom" viewBox="0 0 280 220" aria-hidden="true">
        <path d="M20 30 C 70 40, 90 80, 150 120 C 180 140, 210 150, 250 168" fill="none" stroke="#8d4a55" strokeWidth="3" />
        <path d="M150 120 C 130 150, 150 180, 175 176" fill="none" stroke="#8d4a55" strokeWidth="2" />
        {[
          [48, 42], [78, 58], [108, 78], [86, 96], [132, 108], [168, 150], [196, 162],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <circle r="11" fill="#f4b4c4" />
            <circle r="6" fill="#f7d0da" />
            <circle r="2.2" fill="#e07a92" />
          </g>
        ))}
      </svg>
      <svg className="splash-ribbon" viewBox="0 0 400 160" aria-hidden="true">
        <path d="M0 40 C 80 10, 140 90, 240 50 C 320 18, 360 70, 400 40" fill="none" stroke="#d7e9fb" strokeWidth="28" strokeLinecap="round" />
        <path d="M40 110 C 120 70, 200 140, 300 90 C 350 66, 380 100, 400 80" fill="none" stroke="#eef6ff" strokeWidth="22" strokeLinecap="round" />
      </svg>
      <div className="splash-center">
        <img src="/logo.png" alt="" />
        <span className="splash-spin" aria-hidden="true" />
        <p>{t.loading}</p>
      </div>
      <svg className="splash-city" viewBox="0 0 520 180" aria-hidden="true">
        <path fill="#c5d9f2" d="M40 150 L40 110 L58 110 L58 90 L78 90 L78 120 L96 120 L96 70 L120 70 L120 150 Z M140 150 L140 100 L168 100 L168 78 L190 78 L190 150 Z M210 150 L210 88 L228 88 L228 60 L246 48 L264 60 L264 88 L282 88 L282 150 Z M300 150 L300 96 L340 96 L340 150 Z" />
        <path fill="#9bb8dc" d="M360 150 L372 150 L372 70 L380 70 L380 28 L388 28 L388 18 L396 8 L404 18 L404 28 L412 28 L412 70 L420 70 L420 150 Z" />
        <path fill="#b7cce6" d="M80 150 C 120 120, 160 128, 210 108 C 250 92, 280 110, 320 96 L 320 150 Z" />
        <path fill="#d5e4f6" d="M430 150 L438 118 L450 118 L450 96 L470 80 L490 96 L490 122 L508 122 L508 150 Z" />
      </svg>
      <svg className="splash-waves" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#d7ecff" d="M0 80 C 180 20, 320 120, 520 70 C 760 10, 900 110, 1120 60 C 1280 24, 1360 70, 1440 40 L 1440 220 L 0 220 Z" />
        <path fill="#1f78d6" d="M0 120 C 200 70, 360 150, 560 110 C 800 60, 980 150, 1200 100 C 1320 74, 1380 110, 1440 90 L 1440 220 L 0 220 Z" />
        <path fill="#0c4e9b" d="M0 150 C 220 110, 400 180, 640 140 C 900 96, 1080 170, 1440 120 L 1440 220 L 0 220 Z" />
        <path fill="none" stroke="#d90825" strokeWidth="8" d="M0 146 C 220 108, 400 176, 640 138 C 900 94, 1080 168, 1440 118" />
      </svg>
    </div>
  );
}

function Banner() {
  const { lang } = useLang();
  const t = copy[lang];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return undefined;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  function go(next) {
    setIndex((next + slides.length) % slides.length);
  }

  return (
    <section className="banner" id="dau-trang" aria-roledescription={t.slideshow} aria-label={t.bannerLabel}>
      <div className="banner-frame">
        {slides.map((slide, slideIndex) => (
          <div className={slideIndex === index ? "banner-slide is-on" : "banner-slide"} key={slide.src}>
            <img src={slide.src} alt={slideIndex === index ? t.slides[slideIndex] : ""} style={slide.focus ? { objectPosition: slide.focus } : undefined} />
          </div>
        ))}
        <button type="button" className="banner-arrow prev" onClick={() => go(index - 1)} aria-label={t.prevPhoto}>
          ‹
        </button>
        <button type="button" className="banner-arrow next" onClick={() => go(index + 1)} aria-label={t.nextPhoto}>
          ›
        </button>
        <div className="banner-dots">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.src}
              type="button"
              className={slideIndex === index ? "is-active" : undefined}
              aria-label={t.photoN(slideIndex + 1)}
              aria-current={slideIndex === index ? "true" : undefined}
              onClick={() => setIndex(slideIndex)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function PartnerRail() {
  const { lang } = useLang();
  const t = copy[lang];
  const per = 4;
  const pages = Math.ceil(partners.length / per);
  const [page, setPage] = useState(0);
  const visible = partners.slice(page * per, page * per + per);

  function go(next) {
    setPage((next + pages) % pages);
  }

  return (
    <section className="partners" id="truong">
      <div className="wrap">
        <p className="eyebrow">{t.partnersEyebrow}</p>
        <h2>{t.partnersTitle}</h2>
        <p className="offer-lead">{t.partnersLead}</p>
        <div className="rail">
          <button type="button" className="rail-arrow" onClick={() => go(page - 1)} aria-label={t.prevPage}>
            ‹
          </button>
          <ul className="partner-grid">
            {visible.map((school) => (
              <li key={school.id}>
                <div className="partner-photo">
                  {school.image ? (
                    <img src={school.image} alt="" />
                  ) : (
                    <span>{school.korean.slice(0, 1)}</span>
                  )}
                </div>
                <h3>{lang === "ko" ? school.korean : school.name}</h3>
                {lang === "vi" ? <p lang="ko">{school.korean}</p> : null}
                <div className="partner-foot">
                  <span>{field(lang, school.city)}</span>
                  <a href={`/truong#${school.id}`} aria-label={t.seeSchool(lang === "ko" ? school.korean : school.name)}>
                    →
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <button type="button" className="rail-arrow" onClick={() => go(page + 1)} aria-label={t.nextPage}>
            ›
          </button>
        </div>
        <div className="dots" role="group" aria-label={t.pickPage}>
          {Array.from({ length: pages }, (_, index) => (
            <button
              key={index}
              type="button"
              className={index === page ? "is-active" : undefined}
              aria-current={index === page ? "true" : undefined}
              aria-label={t.pageN(index + 1)}
              onClick={() => setPage(index)}
            />
          ))}
        </div>
        <a className="btn btn-line more-schools" href="/truong">
          {t.allSchools}
        </a>
      </div>
    </section>
  );
}

function usePath() {
  const readRoute = () => ({
    path: window.location.pathname,
    hash: window.location.hash,
  });
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const sync = () => setRoute(readRoute());
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  return route;
}

function optionLabel(t, item, map) {
  if (item === "Tất cả") return t.all;
  return map[item] || item;
}

export default function App() {
  const { lang, setLang } = useLang();
  const t = copy[lang];
  const [region, setRegion] = useState("Tất cả");
  const [level, setLevel] = useState("Tất cả");
  const [visa, setVisa] = useState("Tất cả");
  const [menuOpen, setMenuOpen] = useState(false);
  const { path, hash } = usePath();

  useEffect(() => {
    function onClick(event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest("a");
      if (!link || link.target === "_blank") return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")) return;
      const url = new URL(link.href);
      if (url.origin !== window.location.origin) return;
      event.preventDefault();
      const next = `${url.pathname}${url.search}${url.hash}`;
      const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (next !== current) {
        window.history.pushState({}, "", next);
        window.dispatchEvent(new PopStateEvent("popstate"));
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    document.title = path === "/"
      ? t.homeTitle
      : `${pageTitle(lang, path) || t.notFoundTitle} — DILAB`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t.meta);
  }, [path, lang, t]);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => document.querySelector(hash)?.scrollIntoView(), 50);
      return () => window.clearTimeout(timer);
    }
    if (path !== "/") window.scrollTo(0, 0);
    return undefined;
  }, [path, hash]);

  const list = schools.filter((school) => {
    if (region !== "Tất cả" && school.region !== region) return false;
    if (level !== "Tất cả" && !school.levels.includes(level)) return false;
    if (visa !== "Tất cả" && !school.visas.includes(visa)) return false;
    return true;
  });

  return (
    <>
      <Splash />
      <a className="skip" href="#noi-dung">
        {t.skip}
      </a>
      <header className="header">
        <div className="utility">
          <div className="wrap utility-bar">
            <nav className="utility-links" aria-label={t.utilityLabel}>
              {t.topLinks.map(([label, href]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </nav>
            <div className="utility-end">
              <div className="lang-switch" role="group" aria-label={t.langLabel}>
                <button type="button" className={lang === "vi" ? "is-on" : undefined} aria-pressed={lang === "vi"} onClick={() => setLang("vi")}>Việt</button>
                <span aria-hidden="true">|</span>
                <button type="button" className={lang === "ko" ? "is-on" : undefined} aria-pressed={lang === "ko"} onClick={() => setLang("ko")}>한</button>
              </div>
              <a className="hotline" href={`tel:${PHONE}`}>
                {t.hotline}: <strong>{PHONE_LABEL}</strong>
              </a>
            </div>
          </div>
        </div>
        <div className="wrap header-bar">
          <a className="brand" href="/" aria-label="DILAB">
            <img src="/logo-mark.png" alt="" />
            <span className="brand-text">
              <strong>DILAB</strong>
              <small>Education</small>
            </span>
          </a>
          <span className="logo-rule" aria-hidden="true" />
          <nav id="site-nav" className={menuOpen ? "nav is-open" : "nav"} aria-label={t.navLabel} onClick={() => setMenuOpen(false)}>
            {t.menus.map((menu) => (
              <div className="menu" key={menu.label}>
                <a href={menu.href}>
                  {menu.label}
                  <svg viewBox="0 0 12 8" aria-hidden="true">
                    <path d="M1 1.5 L6 6.5 L11 1.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </a>
                <div className="menu-panel">
                  {menu.links.map(([label, href]) => (
                    <a key={label} href={href}>
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
            <div className="nav-extra">
              {t.topLinks.map(([label, href]) => (
                <a key={href} href={href}>{label}</a>
              ))}
              <a href="/lien-he">{t.consultCta}</a>
            </div>
          </nav>
          <a className="btn btn-red header-cta" href="/lien-he">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M7 3.5 h7 l4 4 V20 a1 1 0 0 1-1 1 H7 a1 1 0 0 1-1-1 V4.5 a1 1 0 0 1 1-1z M14 3.8 V8 h4.2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path d="M8 12 h8 M8 16 h6" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            {t.consultCta}
          </a>
          <button
            type="button"
            className={menuOpen ? "menu-toggle is-open" : "menu-toggle"}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label={menuOpen ? t.menuClose : t.menu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            {menuOpen ? t.menuClose : t.menu}
          </button>
        </div>
      </header>

      <main id="noi-dung">
        {path === "/" ? (
        <>
        <Banner />
        <section className="intro">
          <div className="wrap intro-grid">
            <img src="/intro.jpg" alt={t.introAlt} />
            <div>
              <h1>{t.introTitle}</h1>
              <p className="lead">{t.introLead}</p>
              <ul className="pillars">
                {t.pillars.map(([title, text], index) => (
                  <li key={title}>
                    <span className="pillar-icon" aria-hidden="true">
                      {index + 1}
                    </span>
                    <div>
                      <h2>{title}</h2>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="actions">
                <a className="btn btn-red" href="/gioi-thieu">{t.learnMore}</a>
                <a className="btn btn-line" href="/lien-he">{t.register}</a>
              </div>
            </div>
          </div>
        </section>

        <section className="about-showcase" id="gioi-thieu">
          <div className="wrap about-showcase-grid">
            <div>
              <p className="eyebrow">{t.aboutEyebrow}</p>
              <h2>{t.aboutTitle}</h2>
              <p>{t.aboutP1}</p>
              <p>{t.aboutP2}</p>
              <p className="capital">{t.capital}</p>
              <a className="btn btn-navy" href="/gioi-thieu">{t.learnMoreArrow}</a>
            </div>
            <ul className="leader-cards">
              {staff.map((person) => (
                <li key={person.id}>
                  <img src={person.image} alt={person.name} />
                  <div>
                    <h3>{person.name}</h3>
                    <p>{field(lang, person.role)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="offers" id="dich-vu">
          <div className="wrap">
            <p className="eyebrow">{t.offersEyebrow}</p>
            <h2>{t.offersTitle}</h2>
            <p className="offer-lead">{t.offersLead}</p>
            <ul className="offer-grid">
              {t.offers.map(([title, text, href], index) => (
                <li key={href + title}>
                  <a href={href}>
                    <img className="offer-visual" src={offerImages[index]} alt="" />
                    <span>
                      <strong>{title}</strong>
                      <small>{text}</small>
                    </span>
                    <span className="offer-go" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="why-band" id="vi-sao">
          <div className="wrap why-grid">
            <img src="/why.jpg" alt={t.whyAlt} />
            <div>
              <p className="eyebrow">{t.whyEyebrow}</p>
              <h2>{t.whyTitle}</h2>
              <p className="offer-lead">{t.whyLead}</p>
              <ul className="why-cards">
                {t.why.map(([title, text], index) => (
                  <li key={title}>
                    <span className="why-icon" aria-hidden="true">
                      {index + 1}
                    </span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="process" id="quy-trinh">
          <div className="wrap">
            <p className="eyebrow">{t.stepsEyebrow}</p>
            <h2>{t.stepsTitle}</h2>
            <p className="offer-lead">{t.stepsLead}</p>
            <ol className="steps">
              {t.steps.map(([title, text], index) => (
                <li key={title}>
                  <span className="step-badge">{t.step} {index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {index < t.steps.length - 1 ? (
                    <span className="step-go" aria-hidden="true">
                      →
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <PartnerRail />

        <section className="japan-band" id="du-hoc-nhat">
          <div className="wrap japan-band-grid">
            <img src="/japan/hero.jpg" alt={t.japan.alt} />
            <div>
              <p className="eyebrow">{t.japanHomeEyebrow}</p>
              <h2>{t.japanHomeTitle}</h2>
              <p className="offer-lead">{t.japanHomeLead}</p>
              <a className="btn btn-red" href="/du-hoc-nhat">{t.japanHomeCta}</a>
            </div>
          </div>
        </section>

        <section className="sim-band" id="sim-kt">
          <div className="wrap">
            <p className="eyebrow">{t.simHomeEyebrow}</p>
            <h2>{t.simHomeTitle}</h2>
            <p className="offer-lead">{t.simHomeLead}</p>
            <div className="actions">
              <a className="btn btn-red" href="/sim-kt">{t.simHomeCta}</a>
              <a className="btn btn-line" href="https://m4u-vn.com" target="_blank" rel="noreferrer">{t.sim.register}</a>
            </div>
          </div>
        </section>

        <section className="section section-line" id="danh-sach">
          <div className="wrap">
            <div className="section-head">
              <h2>{t.lookupTitle}</h2>
              <p>{t.lookupLead}</p>
            </div>
            <form className="filters" aria-label={t.filterLabel}>
              <label>
                {t.region}
                <select value={region} onChange={(event) => setRegion(event.target.value)}>
                  {regions.map((item) => (
                    <option key={item} value={item}>{optionLabel(t, item, t.cities)}</option>
                  ))}
                </select>
              </label>
              <label>
                {t.level}
                <select value={level} onChange={(event) => setLevel(event.target.value)}>
                  {levels.map((item) => (
                    <option key={item} value={item}>{optionLabel(t, item, t.levels)}</option>
                  ))}
                </select>
              </label>
              <label>
                {t.visaType}
                <select value={visa} onChange={(event) => setVisa(event.target.value)}>
                  {visas.map((item) => (
                    <option key={item} value={item}>
                      {item === "Tất cả" ? t.all : `${item} · ${t.visas[item]}`}
                    </option>
                  ))}
                </select>
              </label>
            </form>
            <p className="count" aria-live="polite">{t.schoolCount(list.length)}</p>
            {list.length === 0 ? (
              <p className="empty">{t.emptyHome}</p>
            ) : (
              <ul className="cards">
                {list.map((school) => (
                  <li key={school.id}>
                    {school.image ? <img className="card-photo" src={school.image} alt="" /> : null}
                    <p className="city">{field(lang, school.city)}{ranks[school.id] ? ` · ${ranks[school.id]}` : ""}</p>
                    <h3>{lang === "ko" ? school.korean : school.name}</h3>
                    {lang === "vi" ? <p className="korean" lang="ko">{school.korean}</p> : null}
                    <p className="meta">{school.visas.join(" · ")} · {school.levels.map((item) => t.levels[item] || item).join(" · ")}</p>
                    <p className="meta">{field(lang, school.fees)}</p>
                    <p className="ref"><a href={`/truong#${school.id}`}>{t.details}</a></p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="voices" id="cam-nhan">
          <div className="wrap">
            <p className="eyebrow">{t.voicesEyebrow}</p>
            <h2>{t.voicesTitle}</h2>
            <p className="offer-lead">{t.voicesLead}</p>
            <ul className="voice-grid">
              {t.voices.map(([quote, name, role, school]) => (
                <li key={name}>
                  <p className="quote">“{quote}”</p>
                  <div>
                    <span className="voice-cap" aria-hidden="true">{t.studyCap}</span>
                    <p>
                      <strong>{name}</strong>
                      {role}
                      <br />
                      {school}
                    </p>
                    <p className="stars" aria-label={t.fiveStars}>★★★★★</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="news" id="tin-tuc">
          <div className="wrap">
            <p className="eyebrow">{t.newsEyebrow}</p>
            <h2>{t.newsTitle}</h2>
            <p className="offer-lead">{t.newsLead}</p>
            <div className="news-grid">
              <article className="news-feature">
                <a href={featuredMeta.href}>
                  <img src={featuredMeta.image} alt={t.featuredNews[2]} />
                  <span className="news-badge">{t.featured}</span>
                  <div className="news-feature-copy">
                    <h3>{t.featuredNews[0]}</h3>
                    <p>
                      <span>{featuredMeta.date}</span>
                      <span>{t.featuredNews[1]}</span>
                    </p>
                  </div>
                </a>
              </article>
              <ul className="news-list">
                {newsMeta.map((item, index) => (
                  <li key={item.href}>
                    <img src={item.image} alt="" />
                    <div>
                      <h3>{t.news[index][0]}</h3>
                      <p>
                        <span>{item.date}</span>
                        <span>{t.news[index][1]}</span>
                      </p>
                    </div>
                    <a href={item.href} aria-label={t.news[index][0]}>→</a>
                  </li>
                ))}
              </ul>
            </div>
            <a className="btn btn-line more-schools" href="/tin-tuc">{t.allNews}</a>
          </div>
        </section>

        <section className="consult" id="lien-he">
          <div className="wrap">
            <p className="eyebrow">{t.consultEyebrow}</p>
            <h2>{t.consultTitle}</h2>
            <p className="offer-lead">{t.consultLead}</p>
            <div className="consult-grid">
              <ul className="perks">
                {t.perks.map(([title, text]) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ul>
              <img src="/consult.jpg" alt={t.consultAlt} />
              <ConsultForm />
            </div>
            <ul className="consult-facts">
              <li>
                <strong>{t.addressLabel}</strong>
                <span>{t.address}</span>
              </li>
              <li>
                <strong>{t.hotline}</strong>
                <a href={`tel:${PHONE}`}>{PHONE_LABEL}</a>
              </li>
              <li>
                <strong>{t.emailLabel}</strong>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
            </ul>
          </div>
        </section>
        </>
        ) : (
          <InnerPage path={path} />
        )}
      </main>

      <footer className="footer">
        <div className="footer-sky" aria-hidden="true" />
        <div className="wrap footer-grid">
          <div>
            <a className="footer-logo" href="/" aria-label="DILAB">
              <img src="/logo.png" alt="" />
            </a>
            <p>{t.footerBlurb}</p>
            <a className="zalo-link" href={ZALO} target="_blank" rel="noreferrer">Zalo</a>
          </div>
          <div>
            <h2>{t.footerLinks}</h2>
            <ul>
              {t.quick.map(([label, href]) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{t.footerServices}</h2>
            <ul>
              {t.featuredLinks.map(([label, href]) => (
                <li key={label}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{t.footerContact}</h2>
            <ul className="footer-contact">
              <li>{t.address}</li>
              <li><a href={`tel:${PHONE}`}>{PHONE_LABEL}</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            </ul>
          </div>
        </div>
        <div className="wrap footer-bar">
          <p>{t.copyright}</p>
          <p className="photo-credit">{t.photoCredit}</p>
        </div>
      </footer>

      <nav className="dock" aria-label={t.dockLabel}>
        <a href={`tel:${PHONE}`}>{t.call}</a>
        <a href={ZALO} target="_blank" rel="noreferrer">Zalo</a>
        <a href="/lien-he">{t.signUp}</a>
      </nav>
    </>
  );
}
