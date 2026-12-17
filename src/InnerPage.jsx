import { useState } from "react";
import ConsultForm from "./ConsultForm.jsx";
import { levels, regions, schools, visaMeaning, visas } from "./schools.js";

const PHONE = "0928188811";
const PHONE_LABEL = "0928 188 811";
const EMAIL = "m4uvina@gmail.com";
const ZALO = "https://zalo.me/0928188811";

export const pageTitles = {
  "/gioi-thieu": "Giới thiệu",
  "/dich-vu": "Dịch vụ chính",
  "/cam-nhan": "Cảm nhận học viên",
  "/tuyen-dung": "Tuyển dụng",
  "/lien-he": "Liên hệ",
  "/dang-nhap": "Đăng nhập học viên",
  "/vi-sao": "Vì sao Hàn Quốc",
  "/truong": "Tra cứu trường",
  "/tieng-han": "Tiếng Hàn",
  "/ho-so": "Hồ sơ và visa",
  "/tai-han-quoc": "Tại Hàn Quốc",
  "/viec-lam": "Việc làm",
  "/sau-tot-nghiep": "Sau tốt nghiệp",
  "/tin-tuc": "Tin tức và sự kiện",
  "/quy-trinh": "Quy trình 6 bước",
  "/tin-tuc/du-hoc-2026": "Du học Hàn Quốc 2026",
  "/tin-tuc/hoc-bong-2026": "Học bổng 2026",
  "/tin-tuc/visa-2026": "Visa du học 2026",
  "/tin-tuc/su-kien-tphcm": "Sự kiện tư vấn",
  "/tin-tuc/techfest-2026": "Techfest Vietnam 2026",
  "/tin-tuc/lam-viec-ninh-binh": "Làm việc tại Ninh Bình",
  "/tin-tuc/ky-ket-nacentech": "Ký kết với NACENTECH",
};

const reasons = [
  ["Chất lượng giáo dục", "Đại học Hàn Quốc được đánh giá cao trên bảng xếp hạng quốc tế, nổi bật ở công nghệ, kinh tế, thiết kế, y tế và truyền thông. Sinh viên học trong môi trường hiện đại, với trang thiết bị và cách đào tạo cập nhật."],
  ["Học bổng", "Nhiều trường đại học và viện ngôn ngữ có gói học bổng từ 30% đến 100% học phí cho sinh viên quốc tế có thành tích học tập tốt."],
  ["Văn hóa và đường bay", "Đời sống Hàn Quốc có nhiều nét gần với Việt Nam, du học sinh dễ thích nghi hơn. Bay từ Việt Nam sang Hàn Quốc khoảng 4 giờ, gia đình có thể sang thăm."],
  ["Việc làm sau tốt nghiệp", "Sau khi học xong, du học sinh có thể ở lại làm việc tại các tập đoàn như Samsung, LG, Hyundai, hoặc về Việt Nam khi công ty Hàn Quốc đang cần người thông thạo tiếng Hàn."],
];

const services = [
  ["Tư vấn lộ trình", "Chọn hướng du học phù hợp với trình độ, độ tuổi và điều kiện tài chính của từng học viên."],
  ["Hồ sơ và visa", "Hỗ trợ hoàn thiện hồ sơ và thủ tục visa D-4-1, D-2-1, D-2-2, D-2-6."],
  ["Kết nối trường", "Kết nối với trường tiếng, đại học và cao đẳng tại Hàn Quốc."],
  ["Tiếng Hàn và TOPIK", "Hướng dẫn học tiếng Hàn và ôn thi TOPIK."],
];

const voices = [
  ["Nguyễn Minh Anh", "Du học sinh ngành Truyền thông, Đại học Hanyang", "Nhờ sự tư vấn tận tâm và hỗ trợ chi tiết từ MADE FOR YOU VINA, mình đã hoàn thành hồ sơ visa D-2 và nhập học tại Hàn Quốc đúng kế hoạch. Rất cảm ơn đội ngũ đã luôn đồng hành và giải đáp mọi thắc mắc!"],
  ["Trần Hoài Nam", "Du học sinh ngành Kinh doanh, Đại học Korea", "Lớp tiếng Hàn tại MADE FOR YOU VINA rất chất lượng, giáo viên nhiệt tình và lộ trình rõ ràng. Nhờ vậy, mình tự tin hơn khi phỏng vấn visa và nhanh chóng hòa nhập với môi trường học tập tại Hàn Quốc."],
  ["Lê Thị Thu Hằng", "Du học sinh ngành Ngôn ngữ Hàn, Đại học Yonsei", "Từ khâu chọn trường, chuẩn bị hồ sơ đến hỗ trợ khi sang Hàn, mình đều nhận được sự hướng dẫn tận tình, chuyên nghiệp. MADE FOR YOU VINA thực sự là người bạn đồng hành đáng tin cậy!"],
];

const news = [
  ["10/06/2026", "Hợp tác", "M4U ký kết hợp đồng dịch vụ công nghệ với NACENTECH", "/kyket-1.jpg", "/tin-tuc/ky-ket-nacentech"],
  ["16/12/2026", "Sự kiện", "Chủ tịch Bùi Thanh Tùng làm việc với các sở, ban, ngành tại Ninh Bình", "/ninhbinh-1.jpg", "/tin-tuc/lam-viec-ninh-binh"],
  ["13/12/2026", "Sự kiện", "MADE FOR YOU VINA tại Techfest Vietnam 2026 cùng Viện trưởng Phạm Hồng Quất", "/techfest-1.jpg", "/tin-tuc/techfest-2026"],
  ["12/12/2026", "Du học Hàn Quốc", "Du học Hàn Quốc 2026: Điều kiện, chi phí và lộ trình chi tiết cho học sinh Việt Nam", "/news-featured.jpg", "/tin-tuc/du-hoc-2026"],
  ["10/12/2026", "Học bổng", "Danh sách học bổng du học Hàn Quốc 2026 mới nhất", "/news-scholarship.jpg", "/tin-tuc/hoc-bong-2026"],
  ["08/12/2026", "Hồ sơ – Visa", "Cập nhật chính sách visa du học Hàn Quốc mới nhất năm 2026", "/news-visa.jpg", "/tin-tuc/visa-2026"],
  ["05/12/2026", "Sự kiện", "Sự kiện tư vấn du học Hàn Quốc cùng MADE FOR YOU VINA tại TP. Hồ Chí Minh", "/news-event.jpg", "/tin-tuc/su-kien-tphcm"],
];

const articles = {
  "/tin-tuc/ky-ket-nacentech": {
    kicker: "10/06/2026 · Hợp tác",
    title: "M4U ký kết hợp đồng dịch vụ công nghệ với NACENTECH",
    image: "/kyket-1.jpg",
    imageAlt: "Đoàn M4U và NACENTECH sau lễ ký kết tại Hà Nội",
    imagePosition: "center 40%",
    paragraphs: [
      "Ngày 10 tháng 6 năm 2026, tại Hà Nội, Công ty TNHH MADE FOR U (M4U) ký kết hợp đồng dịch vụ công nghệ với Trung tâm Thử nghiệm và Thương mại hóa Công nghệ, Viện Đổi mới sáng tạo quốc gia NASENTECH.",
      "Lễ có tên “Lễ ký kết hợp đồng dịch vụ công nghệ”, giữa Trung tâm Thử nghiệm và Thương mại hóa Công nghệ và Công ty TNHH MADE FOR U. Màn hình buổi lễ ghi logo MFU và NACENTECH.",
    ],
    gallery: [
      ["/kyket-2.png", "Hai bên ký hợp đồng dịch vụ công nghệ"],
      ["/kyket-3.jpg", "Trao đổi văn bản sau khi ký"],
      ["/kyket-4.png", "Màn hình lễ ký kết, Hà Nội, ngày 10/6/2026"],
    ],
  },
  "/tin-tuc/lam-viec-ninh-binh": {
    kicker: "16/12/2026 · Sự kiện",
    title: "Chủ tịch Bùi Thanh Tùng làm việc tại Ủy ban nhân dân tỉnh Ninh Bình",
    image: "/ninhbinh-1.jpg",
    imageAlt: "Đoàn chụp ảnh tại Ủy ban nhân dân tỉnh Ninh Bình",
    imagePosition: "center 32%",
    paragraphs: [
      "Chủ tịch Bùi Thanh Tùng có buổi làm việc với các sở, ban, ngành tại Ủy ban nhân dân tỉnh Ninh Bình.",
      "Ông là chuyên gia của Viện Đổi mới sáng tạo quốc gia NACENTECH và chuyên gia cấp cao của Trung tâm Hỗ trợ khởi nghiệp quốc gia NSSC, thuộc Bộ Khoa học và Công nghệ.",
    ],
    gallery: [
      ["/ninhbinh-2.jpg", "Phát biểu tại buổi làm việc ở Ủy ban nhân dân tỉnh Ninh Bình"],
      ["/ninhbinh-4.jpg", "Trao đổi tại bàn họp"],
      ["/ninhbinh-3.jpg", "Quang cảnh buổi làm việc"],
    ],
  },
  "/tin-tuc/techfest-2026": {
    kicker: "13/12/2026 · Sự kiện",
    title: "MADE FOR YOU VINA tại Techfest Vietnam 2026",
    image: "/techfest-1.jpg",
    imageAlt: "Ảnh lưu niệm trước backdrop Techfest Vietnam 2026",
    imagePosition: "center 62%",
    paragraphs: [
      "MADE FOR YOU VINA tham gia Techfest Vietnam 2026 cùng Viện trưởng Phạm Hồng Quất, Viện Đổi mới sáng tạo quốc gia NASENTECH.",
      "Sự kiện diễn ra từ ngày 11 đến 13 tháng 12 năm 2026 tại phố đi bộ Hồ Hoàn Kiếm, Hà Nội. Chủ đề năm nay là “Hành động đột phá, kiến tạo giá trị”.",
      "Backdrop chương trình ghi Bộ Khoa học và Công nghệ và Ủy ban nhân dân Thành phố Hà Nội. Đoàn chụp ảnh lưu niệm trong các hoạt động của Techfest.",
    ],
    gallery: [
      ["/techfest-2.jpg", "Ảnh bắt tay lưu niệm trước backdrop Techfest Vietnam 2026"],
      ["/techfest-3.jpg", "Ảnh lưu niệm tại chương trình"],
      ["/techfest-4.jpg", "Ảnh lưu niệm trước màn hình ký kết tại chương trình"],
    ],
  },
  "/tin-tuc/du-hoc-2026": {
    kicker: "12/12/2026 · Du học Hàn Quốc",
    title: "Du học Hàn Quốc 2026: Điều kiện, chi phí và lộ trình",
    image: "/news-featured.jpg",
    imageAlt: "Giảng đường đá nhìn qua cành cây",
    paragraphs: [
      "Lộ trình thường bắt đầu bằng việc chọn học tiếng, cao đẳng hoặc đại học, rồi mới chốt trường và loại visa.",
      "Điều kiện thay đổi theo trường và bậc học: trình độ tiếng, học bạ, và khả năng chi trả. MADE FOR YOU VINA xem từng hồ sơ, không dùng một mức điểm chung cho mọi bạn.",
      "Chi phí gồm học phí, ký túc hoặc nhà ở, sinh hoạt và vé bay. Nhiều trường có học bổng 30% đến 100% học phí nếu thành tích phù hợp. Con số cụ thể được nói khi đã có tên trường.",
      "Sáu bước trên trang chủ là khung: tư vấn, học tiếng, hồ sơ visa, nhập cảnh, ổn định, rồi việc làm.",
    ],
  },
  "/tin-tuc/hoc-bong-2026": {
    kicker: "10/12/2026 · Học bổng",
    title: "Học bổng du học Hàn Quốc 2026",
    image: "/news-scholarship.jpg",
    imageAlt: "Sinh viên đang ôn bài trên máy tính",
    paragraphs: [
      "Nhiều trường đại học và viện ngôn ngữ có gói học bổng từ 30% đến 100% học phí cho sinh viên quốc tế có kết quả học tập tốt.",
      "Học bổng không giống nhau giữa các trường. Có suất xét theo học bạ, có suất xét sau khi đã nhập học.",
      "Công ty đối chiếu hồ sơ với điều kiện trường bạn đang nhắm, rồi nói suất nào còn mở. Trang này không đăng một bảng học bổng cố định.",
    ],
  },
  "/tin-tuc/visa-2026": {
    kicker: "08/12/2026 · Hồ sơ – Visa",
    title: "Bốn loại visa du học công ty đang hỗ trợ",
    image: "/news-visa.jpg",
    imageAlt: "Hành khách cầm hộ chiếu và vali",
    paragraphs: [
      "D-4-1 dùng cho chương trình học tiếng. D-2-1 cho cao đẳng. D-2-2 cho đại học. D-2-6 cho chương trình trao đổi.",
      "MADE FOR YOU VINA hỗ trợ hoàn thiện hồ sơ theo đúng loại visa. Quyết định cấp visa thuộc về cơ quan Hàn Quốc.",
      "Khi quy định thay đổi, tư vấn viên cập nhật trực tiếp trên hồ sơ của bạn. Website không thay cho văn bản chính thức.",
    ],
  },
  "/tin-tuc/su-kien-tphcm": {
    kicker: "05/12/2026 · Sự kiện",
    title: "Tư vấn du học Hàn Quốc cho học viên tại TP. Hồ Chí Minh",
    image: "/news-event.jpg",
    imageAlt: "Buổi tư vấn du học",
    paragraphs: [
      "Học viên ở TP. Hồ Chí Minh có thể đăng ký để được sắp một buổi tư vấn với MADE FOR YOU VINA.",
      "Buổi tư vấn đi qua trình độ, độ tuổi, ngân sách, trường và loại visa. Trụ sở công ty vẫn ở Số 16, ngõ 48 Nguyễn Chánh, Yên Hòa, Cầu Giấy, Hà Nội.",
      "Đăng ký bằng mẫu trên trang liên hệ, hoặc gọi 0928 188 811.",
    ],
  },
};

function Frame({ kicker, title, lead, image, imageAlt, imagePosition, children }) {
  return (
    <article className="page">
      <div className="wrap">
        <p className="eyebrow">{kicker}</p>
        <h1>{title}</h1>
        {lead ? <p className="lead page-lead">{lead}</p> : null}
        {image ? <img className={imagePosition ? "page-hero page-hero-people" : "page-hero"} src={image} alt={imageAlt || ""} style={imagePosition ? { objectPosition: imagePosition } : undefined} /> : null}
        <div className="page-body">{children}</div>
        <div className="actions">
          <a className="btn btn-red" href="/#lien-he">Đăng ký tư vấn</a>
          <a className="btn btn-line" href="/">Về trang chủ</a>
        </div>
      </div>
    </article>
  );
}

function Cards({ items }) {
  return (
    <ul className="page-cards">
      {items.map(([title, text, image, href]) => (
        <li key={title}>
          {image ? <img src={image} alt="" /> : null}
          <h2>{title}</h2>
          <p>{text}</p>
          {href ? <a href={href}>Xem thêm</a> : null}
        </li>
      ))}
    </ul>
  );
}

const schoolPhoto = {
  yonsei: "/yonsei.jpg",
  korea: "/korea.jpg",
  hanyang: "/hanyang.jpg",
  khu: "/news-featured.jpg",
  kookmin: "/kookmin.jpg",
};

function SchoolSearch() {
  const [region, setRegion] = useState("Tất cả");
  const [level, setLevel] = useState("Tất cả");
  const [visa, setVisa] = useState("Tất cả");
  const [applied, setApplied] = useState({ region: "Tất cả", level: "Tất cả", visa: "Tất cả" });
  const [openId, setOpenId] = useState("");
  const list = schools.filter((school) => {
    if (applied.region !== "Tất cả" && school.city !== applied.region) return false;
    if (applied.level !== "Tất cả" && !school.levels.includes(applied.level)) return false;
    if (applied.visa !== "Tất cả" && !school.visas.includes(applied.visa)) return false;
    return true;
  });

  function search(event) {
    event.preventDefault();
    setApplied({ region, level, visa });
    setOpenId("");
  }

  return (
    <>
      <form className="lookup-bar" onSubmit={search}>
        <label>
          <span>Khu vực</span>
          <select value={region} onChange={(event) => setRegion(event.target.value)}>
            {regions.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>
          <span>Bậc học</span>
          <select value={level} onChange={(event) => setLevel(event.target.value)}>
            {levels.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>
          <span>Loại visa</span>
          <select value={visa} onChange={(event) => setVisa(event.target.value)}>
            {visas.map((item) => (
              <option key={item} value={item}>
                {item === "Tất cả" ? item : `${item} · ${visaMeaning[item]}`}
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn-red" type="submit">Tìm kiếm</button>
      </form>
      <p className="lookup-count" aria-live="polite">{list.length} trường được tìm thấy</p>
      {list.length === 0 ? (
        <p className="empty">Không có trường khớp bộ lọc này. Chọn Tất cả ở cả ba mục rồi bấm Tìm kiếm.</p>
      ) : (
        <ul className="lookup-grid">
          {list.map((school) => (
            <li key={school.id}>
              {schoolPhoto[school.id] ? (
                <img src={schoolPhoto[school.id]} alt="" />
              ) : (
                <span className="lookup-mark" aria-hidden="true">{school.name.split(" ").map((word) => word[0]).slice(0, 2).join("")}</span>
              )}
              <div>
                <h2>{school.name}</h2>
                <p lang="ko">{school.korean}</p>
                <p>{school.city}</p>
                <p>{school.levels.join(" · ")}</p>
                <p className="lookup-visas">{school.visas.map((code) => `${code} ${visaMeaning[code]}`).join(" · ")}</p>
                <button
                  type="button"
                  onClick={() => setOpenId(openId === school.id ? "" : school.id)}
                >
                  {openId === school.id ? "Thu gọn" : "Xem chi tiết →"}
                </button>
                {openId === school.id ? <p className="ref">Thông tin tham khảo. Chưa có trang hồ sơ riêng của trường.</p> : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function InnerPage({ path }) {
  if (path === "/gioi-thieu") {
    return (
      <Frame
        kicker="Giới thiệu công ty"
        title="Du học Hàn Quốc cùng MADE FOR YOU VINA"
        lead="Công ty TNHH MADE FOR YOU VINA được thành lập ngày 26 tháng 10 năm 2026, trụ sở tại Số 16, ngõ 48 Nguyễn Chánh, Yên Hòa, Cầu Giấy, Hà Nội."
      >
        <div className="story">
          <p>
            Công ty được dẫn dắt bởi ông Bùi Thanh Tùng, Chủ tịch, và bà Nguyễn Thị Hải Anh, Giám đốc điều hành. MADE FOR YOU VINA ra đời để đồng hành, tư vấn và hỗ trợ toàn diện cho người có ước mơ du học Hàn Quốc. Vốn điều lệ 1.000.000.000 đồng. Hotline <a href={`tel:${PHONE}`}>{PHONE_LABEL}</a>. Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
          <div className="leaders">
            <figure>
              <img src="/thanh-tung.jpg" alt="Bùi Thanh Tùng, Chủ tịch" />
              <figcaption>
                <strong>Bùi Thanh Tùng</strong>
                <span>Chủ tịch</span>
                <p>Chuyên gia Viện Đổi mới sáng tạo quốc gia NACENTECH và chuyên gia cấp cao Trung tâm Hỗ trợ khởi nghiệp quốc gia NSSC, Bộ Khoa học và Công nghệ.</p>
              </figcaption>
            </figure>
            <figure>
              <img src="/hai-anh.jpg" alt="Nguyễn Thị Hải Anh, Giám đốc điều hành" />
              <figcaption>
                <strong>Nguyễn Thị Hải Anh</strong>
                <span>Giám đốc điều hành</span>
              </figcaption>
            </figure>
          </div>
          <div className="story-block">
            <div>
              <h2>Vì sao chọn du học Hàn Quốc?</h2>
              <p>Hàn Quốc là một trong những điểm đến du học được nhiều bạn Việt Nam chọn, nhờ giáo dục, học bổng, văn hóa gần gũi và cơ hội việc làm sau tốt nghiệp.</p>
            </div>
            <img src="/hero.jpg" alt="Hyangwonjeong tại cung Gyeongbokgung" />
          </div>
          <Cards items={reasons} />
          <div className="story-block">
            <img src="/why.jpg" alt="Sinh viên đi trên khuôn viên tại Seoul" />
            <div>
              <h2>Dịch vụ của MADE FOR YOU VINA</h2>
              <p>Tư vấn lộ trình theo trình độ, độ tuổi và tài chính. Hỗ trợ hồ sơ visa. Kết nối trường tiếng, đại học, cao đẳng. Hướng dẫn học tiếng Hàn và ôn TOPIK.</p>
            </div>
          </div>
          <Cards items={services} />
        </div>
      </Frame>
    );
  }

  if (path === "/dich-vu") {
    return (
      <Frame kicker="Dịch vụ chính" title="Giải pháp du học Hàn Quốc toàn diện" lead="Hỗ trợ từ bước chuẩn bị tại Việt Nam đến khi ổn định học tập và cuộc sống tại Hàn Quốc." image="/intro.jpg" imageAlt="Người đang soạn hồ sơ trên máy tính">
        <Cards items={[
          ["Tư vấn lộ trình", "Chọn hướng du học phù hợp với trình độ, độ tuổi và điều kiện tài chính của từng học viên.", "/svc-1.jpg", "/vi-sao"],
          ["Hồ sơ và visa", "Hỗ trợ hoàn thiện hồ sơ và thủ tục visa D-4-1, D-2-1, D-2-2, D-2-6.", "/svc-3.jpg", "/ho-so"],
          ["Kết nối trường", "Kết nối với trường tiếng, đại học và cao đẳng tại Hàn Quốc.", "/kookmin.jpg", "/truong"],
          ["Tiếng Hàn và TOPIK", "Hướng dẫn học tiếng Hàn và ôn thi TOPIK.", "/svc-2.jpg", "/tieng-han"],
          ["Hỗ trợ tại Hàn Quốc", "Hướng dẫn nhập học, chỗ ở và ổn định những ngày đầu.", "/svc-5.jpg", "/tai-han-quoc"],
          ["Định hướng tương lai", "Tư vấn việc làm, thực tập và hướng đi sau tốt nghiệp.", "/svc-6.jpg", "/sau-tot-nghiep"],
        ]} />
      </Frame>
    );
  }

  if (path === "/cam-nhan") {
    return (
      <Frame kicker="Cảm nhận học viên" title="Đồng hành hôm nay, thành công ngày mai" lead="Những chia sẻ từ học viên đã và đang du học tại Hàn Quốc cùng MADE FOR YOU VINA." image="/why.jpg" imageAlt="Sinh viên đi trên khuôn viên tại Seoul">
        <ul className="voice-grid">
          {voices.map(([name, role, quote]) => (
            <li key={name}>
              <p className="quote">“{quote}”</p>
              <p>
                <strong>{name}</strong>
                {role}
              </p>
              <p className="stars" aria-label="5 sao">★★★★★</p>
            </li>
          ))}
        </ul>
      </Frame>
    );
  }

  if (path === "/tuyen-dung") {
    return (
      <Frame kicker="Tuyển dụng" title="Làm việc cùng MADE FOR YOU VINA" lead="Công ty nhận thông tin cộng tác cho tư vấn du học, đào tạo tiếng Hàn và hỗ trợ hồ sơ." image="/intro.jpg" imageAlt="Người đang soạn hồ sơ trên máy tính">
        <Cards items={[
          ["Tư vấn du học", "Người trao đổi được với học viên và gia đình, nói rõ lộ trình, chi phí và loại visa."],
          ["Đào tạo tiếng Hàn", "Người dạy hoặc hỗ trợ lớp tiếng và phần ôn TOPIK."],
          ["Hồ sơ", "Người rà mục hồ sơ D-4-1, D-2-1, D-2-2, D-2-6 trước khi nộp."],
        ]} />
        <p>Chưa có danh sách vị trí đang mở cố định. Ghi rõ việc bạn muốn làm trong mẫu tư vấn, hoặc gọi {PHONE_LABEL}. Công ty liên hệ khi có chỗ phù hợp.</p>
      </Frame>
    );
  }

  if (path === "/lien-he") {
    return (
      <Frame kicker="Liên hệ" title="MADE FOR YOU VINA sẵn sàng nghe bạn" lead="Gọi, nhắn Zalo hoặc gửi mẫu tư vấn. Công ty dùng đúng địa chỉ và số đã đăng ký." image="/consult.jpg" imageAlt="Hoa trắng trước mái cung điện ở Seoul">
        <Cards items={[
          ["Địa chỉ", "Số 16, ngõ 48 Nguyễn Chánh, Yên Hòa, Cầu Giấy, Hà Nội"],
          ["Hotline", PHONE_LABEL],
          ["Email", EMAIL],
          ["Zalo", "0928 188 811"],
        ]} />
        <p>
          <a href={`tel:${PHONE}`}>Gọi {PHONE_LABEL}</a>
          {" · "}
          <a href={ZALO} target="_blank" rel="noreferrer">Nhắn Zalo</a>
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
    return (
      <Frame kicker="Học viên" title="Cổng đăng nhập học viên" lead="Dành cho học viên đã làm thủ tục nhập học với MADE FOR YOU VINA.">
        <p>Bản demo này chưa gắn tài khoản học viên, nên không có ô mật khẩu.</p>
        <p>Học viên cần hướng dẫn tài khoản thì gọi {PHONE_LABEL} hoặc nhắn Zalo.</p>
      </Frame>
    );
  }

  if (path === "/vi-sao") {
    return (
      <Frame kicker="Du học" title="Vì sao chọn Hàn Quốc?" lead="Hàn Quốc là một trong những điểm đến du học được nhiều bạn Việt Nam chọn." image="/hero.jpg" imageAlt="Hyangwonjeong tại cung Gyeongbokgung">
        <div className="story-block">
          <div>
            <h2>Gần Việt Nam, dễ thích nghi</h2>
            <p>Đời sống có nhiều nét gần với Việt Nam. Bay từ Việt Nam sang Hàn Quốc khoảng 4 giờ, gia đình có thể sang thăm.</p>
          </div>
          <img src="/why.jpg" alt="Sinh viên đi trên khuôn viên tại Seoul" />
        </div>
        <Cards items={reasons} />
      </Frame>
    );
  }

  if (path === "/truong") {
    return (
      <article className="lookup-page">
        <div className="lookup-hero">
          <div className="wrap">
            <h1>Tra cứu trường</h1>
            <p>Khám phá danh sách các trường đại học, cao đẳng uy tín tại Hàn Quốc</p>
          </div>
        </div>
        <div className="wrap lookup-body">
          <SchoolSearch />
        </div>
      </article>
    );
  }

  if (path === "/tieng-han") {
    return (
      <Frame kicker="Tiếng Hàn" title="Học tiếng Hàn và ôn TOPIK" lead="Lộ trình tiếng được xếp theo trình độ hiện tại, phục vụ nhập học và chuẩn bị hồ sơ." image="/svc-2.jpg" imageAlt="Sinh viên trong một lớp học">
        <Cards items={[
          ["Học tiếng", "Nâng giao tiếp và đọc hiểu trước khi sang Hàn Quốc, theo độ tuổi và trình độ đang có."],
          ["Ôn TOPIK", "Luyện theo yêu cầu của trường và loại hồ sơ bạn đang hướng tới."],
          ["Xếp lớp", "Công ty nghe trình độ rồi gợi ý lớp. Trang này không ghi sĩ số hay điểm chuẩn."],
        ]} />
      </Frame>
    );
  }

  if (path === "/ho-so") {
    return (
      <Frame kicker="Hồ sơ" title="Visa du học D-4-1, D-2-1, D-2-2, D-2-6" lead="Công ty hỗ trợ chuẩn bị hồ sơ theo loại visa. Kết quả xét duyệt thuộc về cơ quan Hàn Quốc." image="/svc-3.jpg" imageAlt="Hành khách cầm hộ chiếu và vali">
        <Cards items={[
          ["D-4-1", "Học tiếng tại trường hoặc viện ngôn ngữ trước khi vào chuyên ngành."],
          ["D-2-1", "Học chương trình cao đẳng."],
          ["D-2-2", "Học chương trình đại học."],
          ["D-2-6", "Chương trình trao đổi, theo thỏa thuận của trường."],
        ]} />
        <p>Muốn được xem hồ sơ đang có đủ mục nào, gửi thông tin ở mẫu đánh giá hồ sơ. Công ty không ghi tỷ lệ đỗ visa trên trang này.</p>
      </Frame>
    );
  }

  if (path === "/tai-han-quoc") {
    return (
      <Frame kicker="Tại Hàn Quốc" title="Ổn định sau khi nhập cảnh" lead="Hỗ trợ các việc đầu tiên để học viên vào học và sinh hoạt được." image="/svc-5.jpg" imageAlt="Học viên tại sân bay">
        <Cards items={[
          ["Nhập cảnh", "Hướng dẫn thủ tục nhập cảnh và đón sân bay khi lịch bay đã chốt."],
          ["Nhập học", "Hỗ trợ thủ tục vào trường và những giấy tờ nhà trường yêu cầu lúc đầu."],
          ["Sinh hoạt", "Gợi ý chỗ ở, mở tài khoản, đăng ký sim và các việc cần trong tuần đầu."],
          ["Hòa nhập", "Văn hóa và nhịp sống gần với Việt Nam hơn nhiều nước khác, bay khoảng 4 giờ."],
        ]} />
      </Frame>
    );
  }

  if (path === "/viec-lam") {
    return (
      <Frame kicker="Việc làm" title="Làm thêm khi học và việc làm sau này" lead="Công ty nói rõ điều kiện làm thêm và hướng việc làm sau tốt nghiệp. Trang này không phải bảng tuyển dụng." image="/svc-6.jpg" imageAlt="Buổi trao đổi về định hướng việc làm">
        <Cards items={[
          ["Khi đang học", "Làm thêm phụ thuộc loại visa, quy định nhà trường và thời điểm bạn đang học. Tư vấn viên nói phần nào được làm."],
          ["Sau tốt nghiệp", "Có thể xem hướng làm việc tại Hàn Quốc, kể cả các tập đoàn như Samsung, LG, Hyundai, nếu hồ sơ và ngành học phù hợp."],
          ["Về Việt Nam", "Công ty Hàn Quốc tại Việt Nam thường cần người thông thạo tiếng Hàn. Đây là một hướng, không phải suất việc làm đã giữ chỗ."],
        ]} />
      </Frame>
    );
  }

  if (path === "/sau-tot-nghiep") {
    return (
      <Frame kicker="Sau tốt nghiệp" title="Ở lại Hàn Quốc hoặc về nước" lead="Ba hướng thường gặp: học tiếp, làm việc, hoặc trở về Việt Nam." image="/consult.jpg" imageAlt="Hoa trắng trước mái cung điện ở Seoul">
        <Cards items={[
          ["Học tiếp", "Xem bậc học cao hơn nếu kết quả học và hồ sơ phù hợp."],
          ["Làm việc", "Định hướng hồ sơ việc làm theo ngành đã học. Không có cam kết một vị trí cụ thể trên website."],
          ["Về nước", "Chuẩn bị giấy tờ tốt nghiệp và cách dùng bằng khi làm việc với doanh nghiệp Hàn Quốc tại Việt Nam."],
        ]} />
        <p><a href="/viec-lam">Xem thêm phần việc làm</a></p>
      </Frame>
    );
  }

  if (path === "/quy-trinh") {
    return (
      <Frame kicker="Du học" title="6 bước từ Việt Nam sang Hàn Quốc" lead="Lộ trình được nói rõ từ lúc chọn trường đến khi ổn định chỗ học và chỗ ở." image="/hero.jpg" imageAlt="Hyangwonjeong tại cung Gyeongbokgung">
        <Cards items={[
          ["1. Tư vấn lộ trình", "Chọn học tiếng, cao đẳng hoặc đại học theo trình độ, độ tuổi và ngân sách."],
          ["2. Học tiếng Hàn", "Học và ôn TOPIK nếu trường hoặc visa yêu cầu."],
          ["3. Hồ sơ và visa", "Hoàn thiện hồ sơ D-4-1, D-2-1, D-2-2 hoặc D-2-6."],
          ["4. Nhập cảnh", "Hướng dẫn thủ tục và đón sân bay khi lịch bay đã chốt."],
          ["5. Ổn định", "Nhập học, chỗ ở, tài khoản và sim trong những ngày đầu."],
          ["6. Việc làm", "Định hướng làm thêm khi đang học và hướng đi sau tốt nghiệp."],
        ]} />
      </Frame>
    );
  }

  if (articles[path]) {
    const article = articles[path];
    return (
      <Frame kicker={article.kicker} title={article.title} image={article.image} imageAlt={article.imageAlt} imagePosition={article.imagePosition}>
        {article.paragraphs.map((text) => <p key={text}>{text}</p>)}
        {article.gallery ? (
          <div className="article-gallery">
            {article.gallery.map(([src, alt]) => (
              <img key={src} src={src} alt={alt} />
            ))}
          </div>
        ) : null}
        <p><a href="/tin-tuc">Về danh sách tin</a></p>
      </Frame>
    );
  }

  if (path === "/tin-tuc") {
    return (
      <Frame kicker="Tin tức và sự kiện" title="Cập nhật thông tin du học Hàn Quốc" lead="Bảy tin đang đăng. Bấm đăng ký tư vấn nếu bạn muốn được giải thích từng tin." image="/kyket-1.jpg" imageAlt="Đoàn M4U và NACENTECH sau lễ ký kết tại Hà Nội" imagePosition="center 40%">
        <ul className="page-cards">
          {news.map(([date, tag, title, image, href]) => (
            <li key={title}>
              <img src={image} alt="" style={String(image).startsWith("/techfest") ? { objectPosition: "center 62%" } : undefined} />
              <h2>{title}</h2>
              <p>{date} · {tag}</p>
              <a href={href}>Đọc tin</a>
            </li>
          ))}
        </ul>
      </Frame>
    );
  }

  return (
    <Frame kicker="MADE FOR YOU VINA" title="Không thấy trang này" lead="Đường dẫn không có trong menu.">
      <p>Quay về trang chủ để xem dịch vụ, trường và mẫu tư vấn.</p>
    </Frame>
  );
}
