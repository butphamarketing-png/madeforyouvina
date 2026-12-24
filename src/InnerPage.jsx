import { useState } from "react";
import ConsultForm from "./ConsultForm.jsx";
import { copy } from "./copy.js";
import { useLang } from "./lang.jsx";
import { japanRegionKo, japanRegions, japanSchools } from "./japanSchools.js";
import { field, levels, ranks, regions, schools, visas } from "./schools.js";
import { staff } from "./staff.js";

const PHONE = "0928188811";
const PHONE_LABEL = "0928 188 811";
const EMAIL = "m4uvina@gmail.com";
const ZALO = "https://zalo.me/0928188811";

const pageNewsMeta = [
  ["10/06/2026", "/kyket-1.jpg", "/tin-tuc/ky-ket-nacentech"],
  ["17/12/2026", "/news/safezone-1.jpg", "/tin-tuc/safezone-2026"],
  ["16/12/2026", "/ninhbinh-1.jpg", "/tin-tuc/lam-viec-ninh-binh"],
  ["13/12/2026", "/techfest-1.jpg", "/tin-tuc/techfest-2026"],
  ["12/12/2026", "/news-featured.jpg", "/tin-tuc/du-hoc-2026"],
  ["10/12/2026", "/news-scholarship.jpg", "/tin-tuc/hoc-bong-2026"],
  ["08/12/2026", "/news-visa.jpg", "/tin-tuc/visa-2026"],
  ["05/12/2026", "/news-event.jpg", "/tin-tuc/su-kien-tphcm"],
];

const articleMeta = {
  "/tin-tuc/ky-ket-nacentech": {
    image: "/kyket-1.jpg",
    imagePosition: "center 40%",
    gallery: ["/kyket-2.png", "/kyket-3.jpg", "/kyket-4.png"],
  },
  "/tin-tuc/safezone-2026": {
    image: "/news/safezone-1.jpg",
    imagePosition: "center 40%",
    gallery: ["/news/safezone-2.jpg", "/techfest-1.jpg"],
  },
  "/tin-tuc/lam-viec-ninh-binh": {
    image: "/ninhbinh-1.jpg",
    imagePosition: "center 32%",
    gallery: ["/ninhbinh-2.jpg", "/ninhbinh-4.jpg", "/ninhbinh-3.jpg"],
  },
  "/tin-tuc/techfest-2026": {
    image: "/techfest-1.jpg",
    imagePosition: "center 62%",
    gallery: ["/techfest-2.jpg", "/techfest-3.jpg", "/techfest-4.jpg"],
  },
  "/tin-tuc/du-hoc-2026": { image: "/news-featured.jpg" },
  "/tin-tuc/hoc-bong-2026": { image: "/news-scholarship.jpg" },
  "/tin-tuc/visa-2026": { image: "/news-visa.jpg" },
  "/tin-tuc/su-kien-tphcm": { image: "/news-event.jpg" },
};

const serviceHrefs = ["/vi-sao", "/ho-so", "/truong", "/du-hoc-nhat", "/tieng-han", "/tai-han-quoc", "/sau-tot-nghiep"];
const serviceImages = ["/svc-1.jpg", "/svc-3.jpg", "/kookmin.jpg", "/japan/kyoto.jpg", "/svc-2.jpg", "/svc-5.jpg", "/svc-6.jpg"];

const schoolPhoto = {
  yonsei: "/yonsei.jpg",
  korea: "/korea.jpg",
  hanyang: "/hanyang.jpg",
  khu: "/news-featured.jpg",
  kookmin: "/kookmin.jpg",
};

function optionLabel(t, item, map) {
  if (item === "Tất cả") return t.all;
  return map[item] || item;
}

function Frame({ kicker, title, lead, image, imageAlt, imagePosition, children }) {
  const { lang } = useLang();
  const t = copy[lang];
  return (
    <article className="page">
      <div className="wrap">
        <p className="eyebrow">{kicker}</p>
        <h1>{title}</h1>
        {lead ? <p className="lead page-lead">{lead}</p> : null}
        {image ? <img className={imagePosition ? "page-hero page-hero-people" : "page-hero"} src={image} alt={imageAlt || ""} style={imagePosition ? { objectPosition: imagePosition } : undefined} /> : null}
        <div className="page-body">{children}</div>
        <div className="actions">
          <a className="btn btn-red" href="/#lien-he">{t.register}</a>
          <a className="btn btn-line" href="/">{t.home}</a>
        </div>
      </div>
    </article>
  );
}

function Cards({ items }) {
  const { lang } = useLang();
  const t = copy[lang];
  return (
    <ul className="page-cards">
      {items.map(([title, text, image, href]) => (
        <li key={title}>
          {image ? <img src={image} alt="" /> : null}
          <h2>{title}</h2>
          <p>{text}</p>
          {href ? <a href={href}>{t.more}</a> : null}
        </li>
      ))}
    </ul>
  );
}

function JapanSchoolList() {
  const { lang } = useLang();
  const t = copy[lang];
  const japan = t.japan;
  const [region, setRegion] = useState("Tất cả");
  const list = japanSchools.filter((school) => region === "Tất cả" || school.region === region);

  return (
    <div id="truong-nhat" className="japan-schools">
      <h2 className="page-sub">{japan.schoolsTitle}</h2>
      <p>{japan.schoolsLead}</p>
      <form className="filters" aria-label={japan.schoolsTitle}>
        <label>
          {t.region}
          <select value={region} onChange={(event) => setRegion(event.target.value)}>
            {japanRegions.map((item) => (
              <option key={item} value={item}>{item === "Tất cả" ? t.all : (lang === "ko" ? japanRegionKo[item] : item)}</option>
            ))}
          </select>
        </label>
      </form>
      <ul className="lookup-grid">
        {list.map((school) => (
          <li key={school.id} id={school.id}>
            <img src={school.image} alt="" />
            <div>
              <h2>{lang === "ko" ? school.korean : school.name}</h2>
              <p lang="ja">{school.japanese}</p>
              <p className="lookup-visas">{field(lang, school.city)}</p>
              <dl className="school-facts">
                <dt>{t.factIntakes}</dt><dd>{field(lang, school.intakes)}</dd>
                <dt>{t.factFees}</dt><dd>{field(lang, school.fees)}</dd>
                <dt>{t.factNote}</dt><dd>{field(lang, school.note)}</dd>
              </dl>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SchoolSearch() {
  const { lang } = useLang();
  const t = copy[lang];
  const [region, setRegion] = useState("Tất cả");
  const [level, setLevel] = useState("Tất cả");
  const [visa, setVisa] = useState("Tất cả");
  const [applied, setApplied] = useState({ region: "Tất cả", level: "Tất cả", visa: "Tất cả" });
  const list = schools.filter((school) => {
    if (applied.region !== "Tất cả" && school.region !== applied.region) return false;
    if (applied.level !== "Tất cả" && !school.levels.includes(applied.level)) return false;
    if (applied.visa !== "Tất cả" && !school.visas.includes(applied.visa)) return false;
    return true;
  });

  function search(event) {
    event.preventDefault();
    setApplied({ region, level, visa });
  }

  return (
    <>
      <form className="lookup-bar" onSubmit={search}>
        <label>
          <span>{t.region}</span>
          <select value={region} onChange={(event) => setRegion(event.target.value)}>
            {regions.map((item) => <option key={item} value={item}>{optionLabel(t, item, t.cities)}</option>)}
          </select>
        </label>
        <label>
          <span>{t.level}</span>
          <select value={level} onChange={(event) => setLevel(event.target.value)}>
            {levels.map((item) => <option key={item} value={item}>{optionLabel(t, item, t.levels)}</option>)}
          </select>
        </label>
        <label>
          <span>{t.visaType}</span>
          <select value={visa} onChange={(event) => setVisa(event.target.value)}>
            {visas.map((item) => (
              <option key={item} value={item}>
                {item === "Tất cả" ? t.all : `${item} · ${t.visas[item]}`}
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn-red" type="submit">{t.search}</button>
      </form>
      <p className="lookup-count" aria-live="polite">{t.foundCount(list.length)}</p>
      {list.length === 0 ? (
        <p className="empty">{t.emptyLookup}</p>
      ) : (
        <ul className="lookup-grid">
          {list.map((school) => (
            <li key={school.id} id={school.id}>
              {school.image || schoolPhoto[school.id] ? (
                <img src={school.image || schoolPhoto[school.id]} alt="" />
              ) : (
                <span className="lookup-mark" aria-hidden="true">{school.korean.slice(0, 1)}</span>
              )}
              <div>
                <h2>{lang === "ko" ? school.korean : school.name}</h2>
                {lang === "vi" ? <p lang="ko">{school.korean}</p> : null}
                <p className="lookup-visas">{ranks[school.id] ? `${ranks[school.id]} · ` : ""}{school.visas.map((code) => `${code} ${t.visas[code]}`).join(" · ")}</p>
                <dl className="school-facts">
                  <dt>{t.factType}</dt><dd>{field(lang, school.type)}{school.founded ? ` · ${school.founded}` : ""}</dd>
                  <dt>{t.region}</dt><dd>{field(lang, school.city)}</dd>
                  <dt>{t.factMajors}</dt><dd>{field(lang, school.majors)}</dd>
                  <dt>{t.factIntakes}</dt><dd>{field(lang, school.intakes)}</dd>
                  <dt>{t.factConditions}</dt><dd>{field(lang, school.conditions)}</dd>
                  <dt>{t.factFees}</dt><dd>{field(lang, school.fees)}</dd>
                </dl>
                <p className="ref">{t.referenceNote}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function InnerPage({ path }) {
  const { lang } = useLang();
  const t = copy[lang];
  const about = t.aboutPage;

  if (path === "/gioi-thieu") {
    return (
      <Frame kicker={about.kicker} title={about.title} lead={about.lead}>
        <div className="story">
          <p>
            {about.story} {t.hotline} <a href={`tel:${PHONE}`}>{PHONE_LABEL}</a>. {t.emailLabel} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
          <div className="leaders leaders-team">
            {staff.map((person) => (
              <figure key={person.id}>
                <img src={person.image} alt={person.name} />
                <figcaption>
                  <strong>{person.name}</strong>
                  <span>{field(lang, person.role)}</span>
                  {field(lang, person.bio) ? <p>{field(lang, person.bio)}</p> : null}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="story-block">
            <div>
              <h2>{about.whyTitle}</h2>
              <p>{about.whyText}</p>
            </div>
            <img src="/hero.jpg" alt={about.heroAlt} />
          </div>
          <Cards items={t.reasons} />
          <div className="story-block">
            <img src="/why.jpg" alt={t.whyAlt} />
            <div>
              <h2>{about.serviceTitle}</h2>
              <p>{about.serviceText}</p>
            </div>
          </div>
          <Cards items={t.services} />
        </div>
      </Frame>
    );
  }

  if (path === "/dich-vu") {
    const [kicker, title, lead] = t.frames.services;
    return (
      <Frame kicker={kicker} title={title} lead={lead} image="/intro.jpg" imageAlt={t.introAlt}>
        <Cards items={t.serviceCards.map((card, index) => [...card, serviceImages[index], serviceHrefs[index]])} />
      </Frame>
    );
  }

  if (path === "/cam-nhan") {
    const [kicker, title, lead] = t.frames.voices;
    return (
      <Frame kicker={kicker} title={title} lead={lead} image="/why.jpg" imageAlt={t.whyAlt}>
        <ul className="voice-grid">
          {t.pageVoices.map(([name, role, quote]) => (
            <li key={name}>
              <p className="quote">“{quote}”</p>
              <p><strong>{name}</strong>{role}</p>
              <p className="stars" aria-label={t.fiveStars}>★★★★★</p>
            </li>
          ))}
        </ul>
      </Frame>
    );
  }

  if (path === "/tuyen-dung") {
    const [kicker, title, lead] = t.frames.jobs;
    return (
      <Frame kicker={kicker} title={title} lead={lead} image="/intro.jpg" imageAlt={t.introAlt}>
        <Cards items={t.jobs} />
        <p>{t.jobsNote}</p>
      </Frame>
    );
  }

  if (path === "/lien-he") {
    const [kicker, title, lead] = t.frames.contact;
    return (
      <Frame kicker={kicker} title={title} lead={lead} image="/consult.jpg" imageAlt={t.consultAlt}>
        <Cards items={[
          [t.addressLabel, t.address],
          [t.hotline, PHONE_LABEL],
          [t.emailLabel, EMAIL],
          ["Zalo", "0928 188 811"],
        ]} />
        <p>
          <a href={`tel:${PHONE}`}>{t.callNumber(PHONE_LABEL)}</a>
          {" · "}
          <a href={ZALO} target="_blank" rel="noreferrer">{t.zalo}</a>
          {" · "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
        <div className="contact-form">
          <ConsultForm />
        </div>
      </Frame>
    );
  }

  if (path === "/dang-nhap") {
    const [kicker, title, lead] = t.frames.login;
    return (
      <Frame kicker={kicker} title={title} lead={lead}>
        <p>{t.loginP1}</p>
        <p>{t.loginP2}</p>
      </Frame>
    );
  }

  if (path === "/vi-sao") {
    const [kicker, title, lead] = t.frames.why;
    return (
      <Frame kicker={kicker} title={title} lead={lead} image="/hero.jpg" imageAlt={about.heroAlt}>
        <div className="story-block">
          <div>
            <h2>{t.whyNearTitle}</h2>
            <p>{t.whyNearText}</p>
          </div>
          <img src="/why.jpg" alt={t.whyAlt} />
        </div>
        <Cards items={t.reasons} />
      </Frame>
    );
  }

  if (path === "/truong") {
    return (
      <article className="lookup-page">
        <div className="lookup-hero">
          <div className="wrap">
            <h1>{t.lookupTitle}</h1>
            <p>{t.lookupHero}</p>
          </div>
        </div>
        <div className="wrap lookup-body">
          <SchoolSearch />
        </div>
      </article>
    );
  }

  if (path === "/tieng-han") {
    const [kicker, title, lead] = t.frames.korean;
    return (
      <Frame kicker={kicker} title={title} lead={lead} image="/svc-2.jpg" imageAlt={t.frames.classAlt}>
        <Cards items={t.koreanCards} />
      </Frame>
    );
  }

  if (path === "/ho-so") {
    const [kicker, title, lead] = t.frames.visa;
    return (
      <Frame kicker={kicker} title={title} lead={lead} image="/svc-3.jpg" imageAlt={t.frames.passportAlt}>
        <Cards items={t.visaCards} />
        <p>{t.visaNote}</p>
      </Frame>
    );
  }

  if (path === "/tai-han-quoc") {
    const [kicker, title, lead] = t.frames.settle;
    return (
      <Frame kicker={kicker} title={title} lead={lead} image="/svc-5.jpg" imageAlt={t.frames.settleAlt}>
        <Cards items={t.settleCards} />
      </Frame>
    );
  }

  if (path === "/viec-lam") {
    const [kicker, title, lead] = t.frames.work;
    return (
      <Frame kicker={kicker} title={title} lead={lead} image="/svc-6.jpg" imageAlt={t.frames.workAlt}>
        <Cards items={t.workCards} />
      </Frame>
    );
  }

  if (path === "/sau-tot-nghiep") {
    const [kicker, title, lead] = t.frames.after;
    return (
      <Frame kicker={kicker} title={title} lead={lead} image="/consult.jpg" imageAlt={t.consultAlt}>
        <Cards items={t.afterCards} />
        <p><a href="/viec-lam">{t.jobLink}</a></p>
      </Frame>
    );
  }

  if (path === "/du-hoc-nhat") {
    const japan = t.japan;
    return (
      <Frame kicker={japan.kicker} title={japan.title} lead={japan.lead} image="/japan/hero.jpg" imageAlt={japan.alt}>
        <Cards items={japan.cards} />
        <h2 className="page-sub">{japan.conditionsTitle}</h2>
        <Cards items={japan.conditions} />
        <Cards items={japan.steps} />
        <JapanSchoolList />
        <p>{japan.note}</p>
      </Frame>
    );
  }

  if (path === "/sim-kt") {
    const sim = t.sim;
    return (
      <Frame kicker={sim.kicker} title={sim.title} lead={sim.lead}>
        <p className="sim-highlight">{sim.highlight}</p>
        <div className="sim-register">
          <h2>{sim.register}</h2>
          <p>{sim.registerLead}</p>
          <a className="btn btn-red" href="https://m4u-vn.com" target="_blank" rel="noreferrer">{sim.register}</a>
        </div>
        <h2 className="page-sub">{sim.planTitle} · {sim.planPrice}</h2>
        <ul className="plain-list">
          {sim.planPoints.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <Cards items={sim.visas} />
        <h2 className="page-sub">{sim.loanTitle}</h2>
        <ul className="plain-list">
          {sim.loanPoints.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p>{sim.phoneNote}</p>
        <p>{sim.note}</p>
      </Frame>
    );
  }

  if (path === "/quy-trinh") {
    const [kicker, title, lead] = t.frames.process;
    return (
      <Frame kicker={kicker} title={title} lead={lead} image="/hero.jpg" imageAlt={about.heroAlt}>
        <Cards items={t.processCards} />
      </Frame>
    );
  }

  if (t.articles[path]) {
    const article = t.articles[path];
    const meta = articleMeta[path];
    return (
      <Frame kicker={article.kicker} title={article.title} image={meta.image} imageAlt={article.imageAlt} imagePosition={meta.imagePosition}>
        {article.paragraphs.map((text) => <p key={text}>{text}</p>)}
        {article.links ? (
          <p className="article-links">
            {article.links.map(([label, href]) => (
              <a key={href} href={href} target="_blank" rel="noreferrer">{label}</a>
            ))}
          </p>
        ) : null}
        {meta.gallery ? (
          <div className="article-gallery">
            {meta.gallery.map((src, index) => (
              <img key={src} src={src} alt={article.gallery[index]} />
            ))}
          </div>
        ) : null}
        <p><a href="/tin-tuc">{t.backNews}</a></p>
      </Frame>
    );
  }

  if (path === "/tin-tuc") {
    const [kicker, title, lead] = t.frames.news;
    return (
      <Frame kicker={kicker} title={title} lead={lead} image="/kyket-1.jpg" imageAlt={t.featuredNews[2]} imagePosition="center 40%">
        <ul className="page-cards">
          {pageNewsMeta.map(([date, image, href], index) => (
            <li key={href}>
              <img src={image} alt="" style={String(image).startsWith("/techfest") ? { objectPosition: "center 62%" } : undefined} />
              <h2>{t.pageNews[index][1]}</h2>
              <p>{date} · {t.pageNews[index][0]}</p>
              <a href={href}>{t.read}</a>
            </li>
          ))}
        </ul>
      </Frame>
    );
  }

  const missing = t.frames.missing;
  return (
    <Frame kicker={missing[0]} title={missing[1]} lead={missing[2]}>
      <p>{missing[3]}</p>
    </Frame>
  );
}
