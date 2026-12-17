import { useEffect, useState } from "react";
import ConsultForm from "./ConsultForm.jsx";
import InnerPage, { pageTitles } from "./InnerPage.jsx";
import { levels, regions, schools, visaMeaning, visas } from "./schools.js";

const PHONE = "0928188811";
const PHONE_LABEL = "0928 188 811";
const EMAIL = "m4uvina@gmail.com";
const ZALO = "https://zalo.me/0928188811";

const why = [
  {
    title: "Nền giáo dục chất lượng",
    text: "Top đầu châu Á, bằng cấp được công nhận quốc tế.",
  },
  {
    title: "Chi phí hợp lý",
    text: "Học phí và sinh hoạt phí phù hợp, nhiều chương trình hỗ trợ.",
  },
  {
    title: "Học bổng đa dạng",
    text: "Nhiều suất học bổng từ 30% – 100% học phí.",
  },
  {
    title: "Cơ hội việc làm rộng mở",
    text: "Dễ dàng làm thêm khi học và nhiều cơ hội việc làm sau tốt nghiệp.",
  },
  {
    title: "Văn hóa gần gũi",
    text: "Nhiều nét tương đồng với Việt Nam, dễ hòa nhập và thích nghi.",
  },
  {
    title: "Cơ hội phát triển lâu dài",
    text: "Có thể học nâng cao, làm việc và định cư theo chính sách hỗ trợ của Hàn Quốc.",
  },
];

const pillars = [
  {
    title: "Sứ mệnh",
    text: "Giúp học viên tiếp cận nền giáo dục tiên tiến, mở rộng cơ hội học tập và phát triển nghề nghiệp quốc tế.",
  },
  {
    title: "Lĩnh vực hoạt động",
    text: "Tư vấn du học Hàn Quốc, đào tạo tiếng Hàn, xử lý hồ sơ và visa, hỗ trợ học tập và việc làm tại Hàn Quốc.",
  },
  {
    title: "Cam kết",
    text: "Đồng hành tận tâm, minh bạch và lâu dài cùng học viên trên suốt hành trình từ Việt Nam đến Hàn Quốc.",
  },
];

const offers = [
  {
    title: "Tư vấn du học",
    text: "Chọn trường, chọn ngành và lộ trình phù hợp với năng lực của bạn.",
    href: "/vi-sao",
    image: "/svc-1.jpg",
  },
  {
    title: "Đào tạo tiếng Hàn",
    text: "Nâng cao năng lực tiếng Hàn, đáp ứng yêu cầu nhập học.",
    href: "/tieng-han",
    image: "/svc-2.jpg",
  },
  {
    title: "Hồ sơ và visa",
    text: "Hỗ trợ chuẩn bị hồ sơ, xin visa D-4-1, D-2-1, D-2-2, D-2-6.",
    href: "/ho-so",
    image: "/svc-3.jpg",
  },
  {
    title: "Săn học bổng",
    text: "Tìm kiếm và tư vấn các chương trình học bổng phù hợp.",
    href: "/vi-sao",
    image: "/svc-4.jpg",
  },
  {
    title: "Hỗ trợ tại Hàn Quốc",
    text: "Hướng dẫn nhập học, định cư, sinh hoạt và ổn định cuộc sống.",
    href: "/tai-han-quoc",
    image: "/svc-5.jpg",
  },
  {
    title: "Định hướng tương lai",
    text: "Tư vấn việc làm, thực tập và lộ trình phát triển sau khi tốt nghiệp.",
    href: "/sau-tot-nghiep",
    image: "/svc-6.jpg",
  },
];

const voices = [
  {
    quote:
      "Nhờ sự tư vấn tận tâm và hỗ trợ chi tiết từ MADE FOR YOU VINA, mình đã hoàn thành hồ sơ visa D-2 và nhập học tại Hàn Quốc đúng kế hoạch. Rất cảm ơn đội ngũ đã luôn đồng hành và giải đáp mọi thắc mắc!",
    name: "Nguyễn Minh Anh",
    role: "Du học sinh ngành Truyền thông",
    school: "Đại học Hanyang",
  },
  {
    quote:
      "Lớp tiếng Hàn tại MADE FOR YOU VINA rất chất lượng, giáo viên nhiệt tình và lộ trình rõ ràng. Nhờ vậy, mình tự tin hơn khi phỏng vấn visa và nhanh chóng hòa nhập với môi trường học tập tại Hàn Quốc.",
    name: "Trần Hoài Nam",
    role: "Du học sinh ngành Kinh doanh",
    school: "Đại học Korea",
  },
  {
    quote:
      "Từ khâu chọn trường, chuẩn bị hồ sơ đến hỗ trợ khi sang Hàn, mình đều nhận được sự hướng dẫn tận tình, chuyên nghiệp. MADE FOR YOU VINA thực sự là người bạn đồng hành đáng tin cậy!",
    name: "Lê Thị Thu Hằng",
    role: "Du học sinh ngành Ngôn ngữ Hàn",
    school: "Đại học Yonsei",
  },
];

const featuredNews = {
  title: "M4U ký kết hợp đồng dịch vụ công nghệ với NACENTECH",
  date: "10/06/2026",
  tag: "Hợp tác",
  image: "/kyket-1.jpg",
  alt: "Đoàn M4U và NACENTECH sau lễ ký kết tại Hà Nội",
  href: "/tin-tuc/ky-ket-nacentech",
};

const news = [
  {
    title: "Chủ tịch Bùi Thanh Tùng làm việc với các sở, ban, ngành tại Ninh Bình",
    date: "16/12/2026",
    tag: "Sự kiện",
    image: "/ninhbinh-1.jpg",
    href: "/tin-tuc/lam-viec-ninh-binh",
  },
  {
    title: "MADE FOR YOU VINA tại Techfest Vietnam 2026 cùng Viện trưởng Phạm Hồng Quất",
    date: "13/12/2026",
    tag: "Sự kiện",
    image: "/techfest-1.jpg",
    href: "/tin-tuc/techfest-2026",
  },
  {
    title: "Danh sách học bổng du học Hàn Quốc 2026 mới nhất",
    date: "10/12/2026",
    tag: "Học bổng",
    image: "/news-scholarship.jpg",
    href: "/tin-tuc/hoc-bong-2026",
  },
  {
    title: "Cập nhật chính sách visa du học Hàn Quốc mới nhất năm 2026",
    date: "08/12/2026",
    tag: "Hồ sơ – Visa",
    image: "/news-visa.jpg",
    href: "/tin-tuc/visa-2026",
  },
  {
    title: "Sự kiện tư vấn du học Hàn Quốc cùng MADE FOR YOU VINA tại TP. Hồ Chí Minh",
    date: "05/12/2026",
    tag: "Sự kiện",
    image: "/news-event.jpg",
    href: "/tin-tuc/su-kien-tphcm",
  },
];

const steps = [
  {
    title: "Tư vấn và lựa chọn lộ trình",
    text: "Định hướng trường, ngành học phù hợp với mục tiêu và năng lực của bạn.",
  },
  {
    title: "Đào tạo tiếng Hàn",
    text: "Nâng cao năng lực tiếng Hàn, chuẩn bị cho học tập và xin visa.",
  },
  {
    title: "Chuẩn bị hồ sơ và xin visa",
    text: "Hướng dẫn, hoàn thiện hồ sơ du học và hỗ trợ xin visa đúng quy định.",
  },
  {
    title: "Nhập cảnh Hàn Quốc",
    text: "Hỗ trợ đặt vé, hướng dẫn thủ tục nhập cảnh và đón sân bay.",
  },
  {
    title: "Nhập học và ổn định cuộc sống",
    text: "Hỗ trợ nhập học, tìm chỗ ở, mở tài khoản, đăng ký sim và hòa nhập môi trường mới.",
  },
  {
    title: "Hỗ trợ học tập và việc làm",
    text: "Đồng hành trong suốt quá trình học, giới thiệu việc làm thêm và định hướng việc làm sau tốt nghiệp.",
  },
];

const slides = [
  {
    src: "/hero.jpg",
    alt: "Hyangwonjeong tại cung Gyeongbokgung mùa xuân",
  },
  {
    src: "/why.jpg",
    alt: "Sinh viên đi trên khuôn viên tại Seoul",
    focus: "center 74%",
  },
];

const partners = [
  { name: "Đại học Kookmin", korean: "국민대학교", city: "Seoul", image: "/kookmin.jpg" },
  { name: "Đại học Hanyang", korean: "한양대학교", city: "Seoul", image: "/hanyang.jpg" },
  { name: "Đại học Yonsei", korean: "연세대학교", city: "Seoul", image: "/yonsei.jpg" },
  { name: "Đại học Korea", korean: "고려대학교", city: "Seoul", image: "/korea.jpg" },
  { name: "Đại học Quốc gia Seoul", korean: "서울대학교", city: "Seoul", mark: "SNU" },
  { name: "Đại học Sungkyunkwan", korean: "성균관대학교", city: "Seoul", mark: "SKKU" },
  { name: "Đại học Quốc gia Pusan", korean: "부산대학교", city: "Busan", mark: "PNU" },
  { name: "Đại học Quốc gia Kyungpook", korean: "경북대학교", city: "Daegu", mark: "KNU" },
];

function Splash() {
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
        <p>Đang tải dữ liệu...</p>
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
    <section className="banner" id="dau-trang" aria-roledescription="trình chiếu" aria-label="Hình ảnh du học Hàn Quốc">
      <div className="banner-frame">
        {slides.map((slide, slideIndex) => (
          <div className={slideIndex === index ? "banner-slide is-on" : "banner-slide"} key={slide.src}>
            <img src={slide.src} alt={slideIndex === index ? slide.alt : ""} style={slide.focus ? { objectPosition: slide.focus } : undefined} />
          </div>
        ))}
        <button type="button" className="banner-arrow prev" onClick={() => go(index - 1)} aria-label="Ảnh trước">
          ‹
        </button>
        <button type="button" className="banner-arrow next" onClick={() => go(index + 1)} aria-label="Ảnh sau">
          ›
        </button>
        <div className="banner-dots">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.src}
              type="button"
              className={slideIndex === index ? "is-active" : undefined}
              aria-label={`Ảnh ${slideIndex + 1}`}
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
        <p className="eyebrow">Các trường đại học liên kết</p>
        <h2>Đối tác uy tín tại Hàn Quốc</h2>
        <p className="offer-lead">
          MADE FOR YOU VINA hợp tác với nhiều trường đại học, cao đẳng chất lượng
          tại Hàn Quốc, đáp ứng đa dạng ngành học và nguyện vọng của học viên.
        </p>
        <div className="rail">
          <button type="button" className="rail-arrow" onClick={() => go(page - 1)} aria-label="Trang trước">
            ‹
          </button>
          <ul className="partner-grid">
            {visible.map((school) => (
              <li key={school.name}>
                <div className="partner-photo">
                  {school.image ? (
                    <img src={school.image} alt="" />
                  ) : (
                    <span>{school.mark}</span>
                  )}
                </div>
                <h3>{school.name}</h3>
                <p lang="ko">{school.korean}</p>
                <div className="partner-foot">
                  <span>{school.city}</span>
                  <a href="#danh-sach" aria-label={`Xem ${school.name}`}>
                    →
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <button type="button" className="rail-arrow" onClick={() => go(page + 1)} aria-label="Trang sau">
            ›
          </button>
        </div>
        <div className="dots" role="group" aria-label="Chọn trang trường">
          {Array.from({ length: pages }, (_, index) => (
            <button
              key={index}
              type="button"
              className={index === page ? "is-active" : undefined}
              aria-current={index === page ? "true" : undefined}
              aria-label={`Trang ${index + 1}`}
              onClick={() => setPage(index)}
            />
          ))}
        </div>
        <a className="btn btn-line more-schools" href="#danh-sach">
          Xem tất cả trường liên kết
        </a>
      </div>
    </section>
  );
}

const topLinks = [
  ["Về MADE FOR YOU VINA", "/gioi-thieu"],
  ["Dịch vụ chính", "/dich-vu"],
  ["Cảm nhận học viên", "/cam-nhan"],
  ["Tuyển dụng", "/tuyen-dung"],
  ["Liên hệ", "/lien-he"],
  ["Đăng nhập học viên", "/dang-nhap"],
];

const menus = [
  {
    label: "Du học",
    href: "/vi-sao",
    links: [
      ["Vì sao Hàn Quốc", "/vi-sao"],
      ["Quy trình 6 bước", "/quy-trinh"],
      ["Tra cứu trường", "/truong"],
    ],
  },
  {
    label: "Tiếng Hàn",
    href: "/tieng-han",
    links: [["Học tiếng và ôn TOPIK", "/tieng-han"]],
  },
  {
    label: "Hồ sơ",
    href: "/ho-so",
    links: [
      ["Visa D-4-1, D-2-1, D-2-2, D-2-6", "/ho-so"],
      ["Đánh giá hồ sơ", "/#lien-he"],
    ],
  },
  {
    label: "Tại Hàn Quốc",
    href: "/tai-han-quoc",
    links: [["Ổn định sau khi nhập cảnh", "/tai-han-quoc"]],
  },
  {
    label: "Việc làm",
    href: "/viec-lam",
    links: [["Làm thêm và việc làm sau này", "/viec-lam"]],
  },
  {
    label: "Sau tốt nghiệp",
    href: "/sau-tot-nghiep",
    links: [["Ở lại Hàn Quốc hoặc về nước", "/sau-tot-nghiep"]],
  },
  {
    label: "Công cụ",
    href: "/truong",
    links: [["Tra cứu trường", "/truong"]],
  },
];

function usePath() {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const sync = () => setPath(window.location.pathname);
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  return path;
}

export default function App() {
  const [region, setRegion] = useState("Tất cả");
  const [level, setLevel] = useState("Tất cả");
  const [visa, setVisa] = useState("Tất cả");
  const path = usePath();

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
      ? "MADE FOR YOU VINA — Du học Hàn Quốc"
      : `${pageTitles[path] || "Không thấy trang"} — MADE FOR YOU VINA`;
    if (path === "/" && window.location.hash) {
      document.querySelector(window.location.hash)?.scrollIntoView();
    } else if (path !== "/") {
      window.scrollTo(0, 0);
    }
  }, [path]);

  const list = schools.filter((school) => {
    if (region !== "Tất cả" && school.city !== region) return false;
    if (level !== "Tất cả" && !school.levels.includes(level)) return false;
    if (visa !== "Tất cả" && !school.visas.includes(visa)) return false;
    return true;
  });

  return (
    <>
      <Splash />
      <a className="skip" href="#noi-dung">
        Tới nội dung
      </a>
      <header className="header">
        <div className="utility">
          <div className="wrap utility-bar">
            <nav className="utility-links" aria-label="Liên kết phụ">
              {topLinks.map(([label, href]) => (
                <a key={label} href={href}>
                  {label}
                </a>
              ))}
            </nav>
            <a className="hotline" href={`tel:${PHONE}`}>
              Hotline: <strong>{PHONE_LABEL}</strong>
            </a>
          </div>
        </div>
        <div className="wrap header-bar">
          <a className="brand" href="/" aria-label="MADE FOR YOU VINA">
            <img src="/logo.png" alt="" />
          </a>
          <span className="logo-rule" aria-hidden="true" />
          <nav className="nav" aria-label="Mục trên trang">
            {menus.map((menu) => (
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
            Đánh giá hồ sơ
          </a>
        </div>
      </header>

      <main id="noi-dung">
        {path === "/" ? (
        <>
        <Banner />
        <section className="intro">
          <div className="wrap intro-grid">
            <img
              src="/intro.jpg"
              alt="Người đang soạn hồ sơ trên máy tính"
            />
            <div>
              <h1>MADE FOR YOU VINA – Đồng hành cùng ước mơ du học Hàn Quốc</h1>
              <p className="lead">
                MADE FOR YOU VINA là đơn vị tư vấn du học Hàn Quốc, chuyên cung
                cấp giải pháp toàn diện từ đào tạo tiếng Hàn, chuẩn bị hồ sơ,
                xin visa đến hỗ trợ học tập và ổn định cuộc sống tại Hàn Quốc.
              </p>
              <ul className="pillars">
                {pillars.map((item, index) => (
                  <li key={item.title}>
                    <span className="pillar-icon" aria-hidden="true">
                      {index + 1}
                    </span>
                    <div>
                      <h2>{item.title}</h2>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="actions">
                <a className="btn btn-red" href="/gioi-thieu">
                  Tìm hiểu thêm
                </a>
                <a className="btn btn-line" href="/lien-he">
                  Đăng ký tư vấn
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="about-showcase" id="gioi-thieu">
          <div className="wrap about-showcase-grid">
            <div>
              <p className="eyebrow">Về MADE FOR YOU VINA</p>
              <h2>Giới thiệu</h2>
              <p>
                Công ty TNHH MADE FOR YOU VINA được thành lập ngày 26 tháng 10
                năm 2026, với khát vọng mở cánh cửa giáo dục quốc tế cho các bạn
                trẻ Việt Nam.
              </p>
              <p>
                Với sứ mệnh đồng hành cùng học sinh, sinh viên trên hành trình du học
                và phát triển tương lai, MADE FOR YOU VINA luôn nỗ lực mang đến những
                giải pháp tư vấn chuyên nghiệp, minh bạch và hiệu quả.
              </p>
              <p className="capital">Vốn điều lệ 1.000.000.000 đồng.</p>
              <a className="btn btn-navy" href="/gioi-thieu">Tìm hiểu thêm →</a>
            </div>
            <ul className="leader-cards">
              <li>
                <img src="/thanh-tung.jpg" alt="Bùi Thanh Tùng" />
                <div>
                  <h3>Bùi Thanh Tùng</h3>
                  <p>Chủ tịch. Chuyên gia Viện Đổi mới sáng tạo quốc gia NACENTECH và chuyên gia cấp cao Trung tâm Hỗ trợ khởi nghiệp quốc gia NSSC, Bộ Khoa học và Công nghệ.</p>
                </div>
              </li>
              <li>
                <img src="/hai-anh.jpg" alt="Nguyễn Thị Hải Anh" />
                <div>
                  <h3>Nguyễn Thị Hải Anh</h3>
                  <p>Giám đốc điều hành</p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="offers" id="dich-vu">
          <div className="wrap">
            <p className="eyebrow">Dịch vụ chính</p>
            <h2>Giải pháp du học Hàn Quốc toàn diện</h2>
            <p className="offer-lead">
              Hỗ trợ bạn từ bước chuẩn bị tại Việt Nam đến khi ổn định học tập
              và cuộc sống tại Hàn Quốc.
            </p>
            <ul className="offer-grid">
              {offers.map((item) => (
                <li key={item.title}>
                  <a href={item.href}>
                    <img className="offer-visual" src={item.image} alt="" />
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.text}</small>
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
            <img
              src="/why.jpg"
              alt="Sinh viên đi trên khuôn viên tại Seoul"
            />
            <div>
              <p className="eyebrow">Vì sao chọn</p>
              <h2>Hàn Quốc để du học?</h2>
              <p className="offer-lead">
                Hàn Quốc là điểm đến lý tưởng cho du học sinh Việt Nam với chất
                lượng giáo dục hàng đầu, nhiều học bổng và cơ hội phát triển lâu
                dài.
              </p>
              <ul className="why-cards">
                {why.map((item, index) => (
                  <li key={item.title}>
                    <span className="why-icon" aria-hidden="true">
                      {index + 1}
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="process" id="quy-trinh">
          <div className="wrap">
            <p className="eyebrow">Quy trình du học Hàn Quốc</p>
            <h2>6 bước đơn giản, rõ ràng</h2>
            <p className="offer-lead">
              Lộ trình được xây dựng chuyên nghiệp, đồng hành cùng bạn từ khi
              chuẩn bị hồ sơ đến khi ổn định học tập tại Hàn Quốc.
            </p>
            <ol className="steps">
              {steps.map((item, index) => (
                <li key={item.title}>
                  <span className="step-badge">Bước {index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {index < steps.length - 1 ? (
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

        <section className="section section-line" id="danh-sach">
          <div className="wrap">
            <div className="section-head">
              <h2>Tra cứu trường</h2>
              <p>
                Lọc theo khu vực, bậc học và loại visa.
              </p>
            </div>
            <form className="filters" aria-label="Bộ lọc trường">
              <label>
                Khu vực
                <select value={region} onChange={(event) => setRegion(event.target.value)}>
                  {regions.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label>
                Bậc học
                <select value={level} onChange={(event) => setLevel(event.target.value)}>
                  {levels.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label>
                Loại visa
                <select value={visa} onChange={(event) => setVisa(event.target.value)}>
                  {visas.map((item) => (
                    <option key={item} value={item}>
                      {item === "Tất cả" ? item : `${item} · ${visaMeaning[item]}`}
                    </option>
                  ))}
                </select>
              </label>
            </form>
            <p className="count" aria-live="polite">
              {list.length} trường
            </p>
            {list.length === 0 ? (
              <p className="empty">
                Không có trường khớp bộ lọc này. Chọn Tất cả ở cả ba mục để xem
                lại danh sách.
              </p>
            ) : (
              <ul className="cards">
                {list.map((school) => (
                  <li key={school.id}>
                    <p className="city">{school.city}</p>
                    <h3>{school.name}</h3>
                    <p className="korean" lang="ko">
                      {school.korean}
                    </p>
                    <p className="meta">{school.levels.join(" · ")}</p>
                    <p className="meta">
                      {school.visas
                        .map((code) => `${code} ${visaMeaning[code]}`)
                        .join(" · ")}
                    </p>
                    <p className="ref">Thông tin tham khảo</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="voices" id="cam-nhan">
          <div className="wrap">
            <p className="eyebrow">Cảm nhận học viên</p>
            <h2>Đồng hành hôm nay, thành công ngày mai</h2>
            <p className="offer-lead">
              Những chia sẻ chân thực từ học viên đã và đang du học tại Hàn Quốc
              cùng MADE FOR YOU VINA.
            </p>
            <ul className="voice-grid">
              {voices.map((item) => (
                <li key={item.name}>
                  <p className="quote">“{item.quote}”</p>
                  <div>
                    <span className="voice-cap" aria-hidden="true">
                      Học
                    </span>
                    <p>
                      <strong>{item.name}</strong>
                      {item.role}
                      <br />
                      {item.school}
                    </p>
                    <p className="stars" aria-label="5 sao">
                      ★★★★★
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="news" id="tin-tuc">
          <div className="wrap">
            <p className="eyebrow">Tin tức và sự kiện</p>
            <h2>Cập nhật thông tin du học Hàn Quốc</h2>
            <p className="offer-lead">
              Tin tức mới nhất, thông báo tuyển sinh, học bổng và các sự kiện
              nổi bật từ MADE FOR YOU VINA.
            </p>
            <div className="news-grid">
              <article className="news-feature">
                <a href={featuredNews.href}>
                  <img src={featuredNews.image} alt={featuredNews.alt} />
                  <span className="news-badge">Tin nổi bật</span>
                  <div className="news-feature-copy">
                    <h3>{featuredNews.title}</h3>
                    <p>
                      <span>{featuredNews.date}</span>
                      <span>{featuredNews.tag}</span>
                    </p>
                  </div>
                </a>
              </article>
              <ul className="news-list">
                {news.map((item) => (
                  <li key={item.title}>
                    <img src={item.image} alt="" />
                    <div>
                      <h3>{item.title}</h3>
                      <p>
                        <span>{item.date}</span>
                        <span>{item.tag}</span>
                      </p>
                    </div>
                    <a href={item.href} aria-label={item.title}>
                      →
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <a className="btn btn-line more-schools" href="/tin-tuc">
              Xem tất cả tin tức
            </a>
          </div>
        </section>

        <section className="consult" id="lien-he">
          <div className="wrap">
            <p className="eyebrow">Đăng ký tư vấn</p>
            <h2>Nhận lộ trình du học Hàn Quốc phù hợp nhất</h2>
            <p className="offer-lead">
              Để lại thông tin, đội ngũ tư vấn của MADE FOR YOU VINA sẽ liên hệ
              với bạn trong thời gian sớm nhất.
            </p>
            <div className="consult-grid">
              <ul className="perks">
                <li>
                  <h3>Tư vấn 1:1 miễn phí</h3>
                  <p>Đánh giá hồ sơ, tư vấn lộ trình phù hợp với năng lực và mục tiêu của bạn.</p>
                </li>
                <li>
                  <h3>Lộ trình rõ ràng, minh bạch</h3>
                  <p>Thông tin chi phí, thời gian, điều kiện được giải thích chi tiết, dễ hiểu.</p>
                </li>
                <li>
                  <h3>Đồng hành trọn quá trình</h3>
                  <p>Từ chuẩn bị hồ sơ, xin visa đến khi ổn định học tập tại Hàn Quốc.</p>
                </li>
              </ul>
              <img src="/consult.jpg" alt="Hoa trắng trước mái cung điện ở Seoul" />
              <ConsultForm />
            </div>
            <ul className="consult-facts">
              <li>
                <strong>Địa chỉ</strong>
                <span>Số 16, ngõ 48 Nguyễn Chánh, Yên Hòa, Cầu Giấy, Hà Nội</span>
              </li>
              <li>
                <strong>Hotline</strong>
                <a href={`tel:${PHONE}`}>{PHONE_LABEL}</a>
              </li>
              <li>
                <strong>Email</strong>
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
            <a className="footer-logo" href="/" aria-label="MADE FOR YOU VINA">
              <img src="/logo.png" alt="" />
            </a>
            <p>
              Đồng hành cùng học sinh Việt Nam trên hành trình du học Hàn Quốc
              với dịch vụ tư vấn rõ ràng và tận tâm.
            </p>
            <a className="zalo-link" href={ZALO} target="_blank" rel="noreferrer">
              Zalo
            </a>
          </div>
          <div>
            <h2>Liên kết nhanh</h2>
            <ul>
              <li><a href="/">Trang chủ</a></li>
              <li><a href="/gioi-thieu">Giới thiệu</a></li>
              <li><a href="/dich-vu">Dịch vụ</a></li>
              <li><a href="/truong">Trường liên kết</a></li>
              <li><a href="/tin-tuc">Tin tức và sự kiện</a></li>
              <li><a href="/lien-he">Liên hệ</a></li>
            </ul>
          </div>
          <div>
            <h2>Dịch vụ nổi bật</h2>
            <ul>
              <li><a href="/dich-vu">Tư vấn du học Hàn Quốc</a></li>
              <li><a href="/tieng-han">Đào tạo tiếng Hàn</a></li>
              <li><a href="/ho-so">Hồ sơ và visa du học</a></li>
              <li><a href="/vi-sao">Săn học bổng</a></li>
              <li><a href="/tai-han-quoc">Hỗ trợ tại Hàn Quốc</a></li>
              <li><a href="/sau-tot-nghiep">Định hướng tương lai</a></li>
            </ul>
          </div>
          <div>
            <h2>Thông tin liên hệ</h2>
            <ul className="footer-contact">
              <li>Số 16, ngõ 48 Nguyễn Chánh, Yên Hòa, Cầu Giấy, Hà Nội</li>
              <li><a href={`tel:${PHONE}`}>{PHONE_LABEL}</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            </ul>
          </div>
        </div>
        <div className="wrap footer-bar">
          <p>© 2026 MADE FOR YOU VINA. Tất cả quyền được bảo lưu.</p>
          <p className="photo-credit">Ảnh khuôn viên: Yonsei — Thinkinglex; Korea — Mannaa mohamed, CC BY-SA 4.0; Hanyang — 최광모, CC BY-SA 4.0; Kookmin — hyolee2, CC BY-SA 3.0. Wikimedia Commons.</p>
        </div>
      </footer>

      <nav className="dock" aria-label="Liên hệ nhanh">
        <a href={`tel:${PHONE}`}>Gọi</a>
        <a href={ZALO} target="_blank" rel="noreferrer">
          Zalo
        </a>
        <a href="/lien-he">Đăng ký</a>
      </nav>
    </>
  );
}
