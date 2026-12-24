import {
  useEffect,
  useState,
  useContext,
  createContext,
  type ReactNode,
} from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Globe2,
  MapPin,
  Menu,
  Search,
  Clock,
  Users,
  X,
  Stamp,
  Star,
  Trophy,
  Plus,
  Minus,
  Printer,
  SlidersHorizontal,
} from "lucide-react";
import {
  programs,
  places,
  faqs,
  questions,
  tr,
  type Lang,
  type Pair,
  type Program,
  type Level,
} from "./data";
import {
  safePassport,
  addStamp,
  stats,
  localDate,
  validBooking,
  type Passport,
} from "./model";
const linkItems: { path: string; title: Pair }[] = [
  { path: "/about", title: ["마을 소개", "About"] },
  { path: "/programs", title: ["체험 프로그램", "Programs"] },
  { path: "/map", title: ["마을 지도", "Village map"] },
  { path: "/passport", title: ["영어 여권", "Passport"] },
  { path: "/quiz", title: ["영어 퀴즈", "Quiz"] },
  { path: "/gallery", title: ["갤러리", "Gallery"] },
];
const asset = (name: string) => import.meta.env.BASE_URL + "images/" + name;
const Ctx = createContext<{
  lang: Lang;
  t: (p: Pair) => string;
  passport: Passport;
  setPassport: (p: Passport) => void;
}>({
  lang: "ko",
  t: (p) => p[0],
  passport: { nickname: "", stamps: [], scores: {} },
  setPassport: () => {},
});
const useVillage = () => useContext(Ctx);
function Brand() {
  return (
    <Link className="brand" to="/">
      <span className="brand-mark">
        <Compass size={30} strokeWidth={1.3} />
      </span>
      <span>
        ENGLISH ADVENTURE<small>VILLAGE</small>
      </span>
    </Link>
  );
}
function Header({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const { t } = useVillage();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <header className="header">
      <div className="header-inner">
        <Brand />
        <nav
          aria-label={t(["주 메뉴", "Main navigation"])}
          className={open ? "nav open" : "nav"}
        >
          {linkItems.map((l) => (
            <NavLink key={l.path} to={l.path}>
              {t(l.title)}
            </NavLink>
          ))}
          <Link className="mobile-only btn primary" to="/reservation">
            {t(["체험 예약", "Book a visit"])}
          </Link>
        </nav>
        <div className="header-actions">
          <button
            className="lang"
            onClick={() => setLang(lang === "ko" ? "en" : "ko")}
            aria-label={lang === "ko" ? "Switch to English" : "한국어로 변경"}
          >
            <Globe2 size={17} />
            {lang === "ko" ? "EN" : "한국어"}
          </button>
          <Link className="btn primary desktop-book" to="/reservation">
            {t(["체험 예약", "Book a visit"])}
            <ArrowUpRight size={15} />
          </Link>
          <button
            className="menu-btn"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={t(["메뉴", "Menu"])}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
function Footer() {
  const { t } = useVillage();
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Brand />
          <p>Speak. Explore. Experience.</p>
          <p className="small">
            {t([
              "영어로 세상을 발견하는 특별한 경험.",
              "Discover the world through English.",
            ])}
          </p>
        </div>
        <div>
          <h3>{t(["둘러보기", "Explore"])}</h3>
          {linkItems.slice(0, 4).map((l) => (
            <Link key={l.path} to={l.path}>
              {t(l.title)}
            </Link>
          ))}
        </div>
        <div>
          <h3>{t(["이용 안내", "Information"])}</h3>
          <Link to="/reservation">{t(["체험 예약", "Reservations"])}</Link>
          <Link to="/notice">{t(["공지사항", "Announcements"])}</Link>
          <Link to="/faq">FAQ</Link>
        </div>
        <div>
          <h3>{t(["가상 프로젝트", "Fictional project"])}</h3>
          <p className="small">
            {t([
              "본 사이트는 가상의 영어마을 데모입니다. 실제 시설, 운영 또는 결제를 제공하지 않습니다.",
              "This fictional village demo does not offer real facilities, operations or payments.",
            ])}
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        © 2026 English Adventure Village{" "}
        <span>
          {t(["창작 체험 프로젝트", "Original experiential concept"])}
        </span>
      </div>
    </footer>
  );
}
function Picture({
  index,
  className = "",
}: {
  index: number;
  className?: string;
}) {
  return (
    <div
      className={"program-picture " + className}
      role="img"
      aria-label={programs[index]?.title}
      style={{
        backgroundImage: "url(" + asset("programs.png") + ")",
        backgroundPosition: `${((index % 4) * 100) / 3}% ${index < 4 ? 0 : 100}%`,
      }}
    />
  );
}
function SectionTitle({
  eyebrow,
  title,
  desc,
  children,
}: {
  eyebrow?: string;
  title: Pair;
  desc?: Pair;
  children?: ReactNode;
}) {
  const { t } = useVillage();
  return (
    <div className="section-title">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{t(title)}</h2>
        {desc && <p>{t(desc)}</p>}
      </div>
      {children}
    </div>
  );
}
function PageIntro({
  label,
  title,
  desc,
}: {
  label: string;
  title: Pair;
  desc: Pair;
}) {
  const { t } = useVillage();
  return (
    <section className="page-intro">
      <div className="container">
        <span className="eyebrow">{label}</span>
        <h1>{t(title)}</h1>
        <p>{t(desc)}</p>
      </div>
    </section>
  );
}
function ProgramCard({ p }: { p: Program }) {
  const { t } = useVillage();
  return (
    <motion.article whileHover={{ y: -5 }} className="program-card">
      <Link to={"/programs/" + p.id} className="card-image-link">
        <Picture index={p.image} />
        <span className="level">{p.level}</span>
      </Link>
      <div className="card-body">
        <span className="category">{t(p.category)}</span>
        <h3>
          <Link to={"/programs/" + p.id}>{p.title}</Link>
        </h3>
        <p>{t(p.intro)}</p>
        <div className="meta">
          <span>
            <Clock size={15} />
            {p.minutes}
            {t(["분", " min"])}
          </span>
          <span>
            <Users size={15} />
            {p.min}+
          </span>
          <Link
            to={"/programs/" + p.id}
            className="round-link"
            aria-label={p.title + " details"}
          >
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
function FaqList({ limit }: { limit?: number }) {
  const { t } = useVillage();
  return (
    <div className="faq-list">
      {faqs.slice(0, limit).map((f, i) => (
        <details key={i}>
          <summary>
            {t(f.q)}
            <ChevronDown size={18} />
          </summary>
          <p>{t(f.a)}</p>
        </details>
      ))}
    </div>
  );
}
function Home() {
  const { t, passport } = useVillage();
  const st = stats(passport);
  return (
    <>
      <section
        className="hero"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(10,38,32,.87) 0%,rgba(10,38,32,.55) 43%,rgba(10,38,32,.08) 78%),url(" +
            asset("village.png") +
            ")",
        }}
      >
        <div className="container hero-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="hero-kicker">
              <span /> SPEAK. EXPLORE. EXPERIENCE.
            </span>
            <h1>
              {t(["영어로 떠나는", "Discover a world"])}
              <br />
              <em>{t(["특별한 세계여행", "beyond words."])}</em>
            </h1>
            <p>
              {t([
                "교실을 벗어나, 영어로 세상을 만나세요.\n공항부터 우주까지, 새로운 모험이 시작됩니다.",
                "Step out of the classroom and into a new world.\nYour adventure takes you from the airport to outer space.",
              ])}
            </p>
            <div className="hero-buttons">
              <Link className="btn gold" to="/programs">
                {t(["체험 프로그램 보기", "Explore programs"])}
                <ArrowRight size={19} />
              </Link>
              <Link className="btn outline-light" to="/map">
                <MapPin size={18} />
                {t(["마을 둘러보기", "Explore the village"])}
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="hero-bottom">
          <div>
            <Compass size={22} />
            <span>
              08 <small>{t(["체험 프로그램", "Experiences"])}</small>
            </span>
          </div>
          <div>
            <MapPin size={22} />
            <span>
              12 <small>{t(["탐험 장소", "Destinations"])}</small>
            </span>
          </div>
          <div>
            <Stamp size={22} />
            <span>
              01 <small>{t(["나만의 영어 여권", "Your passport"])}</small>
            </span>
          </div>
        </div>
      </section>
      <section className="container section intro">
        <div className="intro-photo">
          <img
            src={asset("village.png")}
            alt={t([
              "유럽풍 영어마을의 중앙광장",
              "European-inspired village square",
            ])}
            loading="lazy"
          />
          <span className="photo-caption">
            <Compass size={20} /> A world of possibilities
          </span>
        </div>
        <div>
          <span className="eyebrow">THE VILLAGE</span>
          <h2>
            {t([
              "배움이 모험이 되는 곳",
              "Where learning becomes an adventure.",
            ])}
          </h2>
          <p className="lead">
            {t([
              "영어를 공부하는 대신, 영어로 살아보세요. 마을 곳곳에서 만나는 새로운 상황과 미션이 자연스러운 소통의 경험으로 이어집니다.",
              "Rather than studying English, live it. Every corner of the village offers a new situation and a chance to connect.",
            ])}
          </p>
          <Link className="text-link" to="/about">
            {t(["영어마을 이야기", "Our story"])}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="sand section">
        <div className="container">
          <SectionTitle
            eyebrow="SIGNATURE EXPERIENCES"
            title={["오늘의 모험을 선택하세요", "Choose your adventure"]}
            desc={[
              "나만의 관심사에 맞는 영어 체험을 발견해 보세요.",
              "Find the English experience that sparks your curiosity.",
            ]}
          >
            <Link className="text-link" to="/programs">
              {t(["전체 프로그램", "All programs"])}
              <ArrowRight size={18} />
            </Link>
          </SectionTitle>
          <div className="program-grid">
            {programs.slice(0, 4).map((p) => (
              <ProgramCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>
      <section className="container section">
        <SectionTitle
          eyebrow="EXPLORE THE VILLAGE"
          title={[
            "지도 위에서 시작되는 여행",
            "Your journey starts on the map",
          ]}
          desc={[
            "마을의 12개 명소를 직접 탐험해 보세요.",
            "Explore twelve destinations across the village.",
          ]}
        />
        <VillageMap compact />
      </section>
      <section className="passport-strip">
        <div className="container passport-strip-inner">
          <div>
            <span className="eyebrow">ENGLISH PASSPORT</span>
            <h2>
              {t([
                "모든 순간이\n나만의 여행 기록으로",
                "Every moment becomes\na chapter of your journey.",
              ])}
            </h2>
            <p>
              {t([
                "미션을 완료하고 스탬프를 수집하세요. 나만의 영어 여권에 특별한 모험이 쌓입니다.",
                "Finish missions and collect stamps to build a passport full of memories.",
              ])}
            </p>
            <Link className="btn gold" to="/passport">
              {t(["나의 여권 만들기", "Open my passport"])}
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="passport-preview">
            <div className="passport-top">
              <Compass size={40} />
              <span>
                ENGLISH
                <br />
                PASSPORT
              </span>
            </div>
            <p>ADVENTURE EXPLORER</p>
            <div className="preview-stamps">
              {programs.slice(0, 6).map((p) => (
                <div
                  key={p.id}
                  className={passport.stamps.includes(p.id) ? "earned" : ""}
                >
                  <Stamp size={24} />
                  <small>{p.title.split(" ")[0]}</small>
                </div>
              ))}
            </div>
            <div className="progress-track">
              <div style={{ width: st.progress + "%" }} />
            </div>
            <small>
              {passport.stamps.length}/8 {t(["스탬프", "stamps"])}
            </small>
          </div>
        </div>
      </section>
      <section className="container section">
        <SectionTitle
          eyebrow="YOUR ITINERARY"
          title={["추천 체험 코스", "Suggested itineraries"]}
        />
        <div className="course-grid">
          {[
            {
              name: ["첫 영어여행", "First English Journey"] as Pair,
              ids: ["airport", "cafe", "market"],
              text: ["여행·생활 영어", "Travel & everyday English"] as Pair,
            },
            {
              name: ["탐험가의 하루", "Explorer for a Day"] as Pair,
              ids: ["detective", "space", "jurassic"],
              text: ["팀워크·추리·과학", "Teamwork, mystery & science"] as Pair,
            },
            {
              name: ["글로벌 스토리텔러", "Global Storyteller"] as Pair,
              ids: ["magic", "news", "cafe"],
              text: [
                "창의 표현·발표",
                "Creative speaking & presentation",
              ] as Pair,
            },
          ].map((c) => (
            <article className="course" key={c.name[0]}>
              <Compass size={26} />
              <h3>{t(c.name)}</h3>
              <p>{t(c.text)}</p>
              <ol>
                {c.ids.map((id) => (
                  <li key={id}>
                    <Link to={"/programs/" + id}>
                      {programs.find((p) => p.id === id)?.title}
                      <ChevronRight size={14} />
                    </Link>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>
      <section className="sand section">
        <div className="container visit-info">
          <div>
            <span className="eyebrow">PLAN YOUR VISIT</span>
            <h2>{t(["모험을 준비하세요", "Prepare for your adventure"])}</h2>
            <p>
              {t([
                "원하는 체험과 날짜를 선택해 예약 과정을 미리 경험해 보세요. 실제 예약이 아닌 시뮬레이션입니다.",
                "Choose your program and date to try the reservation experience. This is a simulation only.",
              ])}
            </p>
            <Link to="/reservation" className="btn primary">
              {t(["예약 시뮬레이션", "Try a reservation"])}
              <ArrowRight size={17} />
            </Link>
          </div>
          <div className="info-points">
            <div>
              <CalendarDays />
              <strong>{t(["체험 일정", "Experience schedule"])}</strong>
              <span>
                {t([
                  "프로그램별 가상 일정 제공",
                  "Sample schedules per program",
                ])}
              </span>
            </div>
            <div>
              <Users />
              <strong>{t(["참여 대상", "Participants"])}</strong>
              <span>
                {t(["어린이 · 청소년 · 성인", "Children · teens · adults"])}
              </span>
            </div>
            <div>
              <BookOpen />
              <strong>{t(["영어 난이도", "English levels"])}</strong>
              <span>Beginner · Intermediate · Advanced</span>
            </div>
          </div>
        </div>
      </section>
      <section className="container section faq-section">
        <SectionTitle title={["자주 묻는 질문", "Frequently asked questions"]}>
          <Link className="text-link" to="/faq">
            {t(["전체 FAQ", "All FAQs"])}
            <ArrowRight size={17} />
          </Link>
        </SectionTitle>
        <FaqList limit={3} />
      </section>
    </>
  );
}
function About() {
  const { t } = useVillage();
  return (
    <>
      <PageIntro
        label="OUR STORY"
        title={["영어를 살아보는 마을", "A village to live in English"]}
        desc={[
          "해외여행, 상황별 회화, 미션형 학습이 만나는 상상의 공간입니다.",
          "An imagined meeting place for travel, conversation and missions.",
        ]}
      />
      <section className="container section intro">
        <img
          className="about-photo"
          src={asset("village.png")}
          alt="Village concept"
          loading="lazy"
        />
        <div>
          <h2>
            {t([
              "말하는 용기가 자라는 곳",
              "A place to build speaking confidence",
            ])}
          </h2>
          <p className="lead">
            {t([
              "실수를 두려워하지 않고, 상황 속에서 직접 영어를 사용하며 배움을 즐길 수 있도록 설계했습니다.",
              "A space designed to make speaking English joyful through real-world situations without fear of mistakes.",
            ])}
          </p>
          <Link className="btn primary" to="/programs">
            {t(["체험 보러 가기", "Explore experiences"])}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <section className="sand section">
        <div className="container">
          <SectionTitle title={["우리의 교육 방식", "Our learning approach"]} />
          <div className="course-grid">
            {[
              ["Speak", "직접 말하고 소통하기", "Speak and connect"],
              [
                "Explore",
                "상황 속에서 발견하기",
                "Discover through situations",
              ],
              [
                "Experience",
                "미션으로 기억에 남기기",
                "Remember through missions",
              ],
            ].map((x) => (
              <article className="course" key={x[0]}>
                <Star />
                <h3>{x[0]}</h3>
                <p>{t([x[1], x[2]])}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
function Programs() {
  const { t } = useVillage();
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("");
  const [age, setAge] = useState("");
  const [cat, setCat] = useState("");
  const results = programs.filter(
    (p) =>
      (!search ||
        [p.title, t(p.name), t(p.intro)]
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase().trim())) &&
      (!level || p.level === level) &&
      (!age || (p.min <= Number(age) && p.max >= Number(age))) &&
      (!cat || p.category[1] === cat),
  );
  const cats = [
    ...new Map(programs.map((p) => [p.category[1], p.category])).values(),
  ];
  return (
    <>
      <PageIntro
        label="OUR EXPERIENCES"
        title={["어떤 모험을 떠나볼까요?", "Which adventure will you choose?"]}
        desc={[
          "영어 실력과 관심사에 맞는 8가지 체험 프로그램을 만나보세요.",
          "Discover eight experiences matched to your interests and English level.",
        ]}
      />
      <section className="container section">
        <div className="filters">
          <label className="search">
            <Search size={20} />
            <input
              placeholder={t(["프로그램 검색", "Search programs"])}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <label>
            <span>{t(["난이도", "Level"])}</span>
            <select value={level} onChange={(e) => setLevel(e.target.value)}>
              <option value="">{t(["모든 난이도", "All levels"])}</option>
              {["Beginner", "Intermediate", "Advanced"].map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </label>
          <label>
            <span>{t(["연령", "Age"])}</span>
            <select value={age} onChange={(e) => setAge(e.target.value)}>
              <option value="">{t(["전체", "All ages"])}</option>
              {[7, 8, 10, 13, 16, 20].map((a) => (
                <option key={a} value={a}>
                  {a}
                  {t(["세", " yrs"])}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>{t(["카테고리", "Category"])}</span>
            <select value={cat} onChange={(e) => setCat(e.target.value)}>
              <option value="">{t(["전체", "All categories"])}</option>
              {cats.map((c) => (
                <option key={c[1]} value={c[1]}>
                  {t(c)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="results-line">
          <span>
            <SlidersHorizontal size={16} />
            {results.length} {t(["개 프로그램", "programs"])}
          </span>
          <button
            className="text-link"
            onClick={() => {
              setSearch("");
              setLevel("");
              setAge("");
              setCat("");
            }}
          >
            {t(["필터 초기화", "Reset filters"])}
          </button>
        </div>
        {results.length ? (
          <div className="program-grid">
            {results.map((p) => (
              <ProgramCard key={p.id} p={p} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <Search />
            <h2>{t(["검색 결과가 없습니다", "No programs found"])}</h2>
            <p>
              {t([
                "다른 조건으로 다시 검색해 보세요.",
                "Try different filters.",
              ])}
            </p>
          </div>
        )}
      </section>
    </>
  );
}
function ProgramDetail() {
  const { id } = useParams();
  const { t, passport, setPassport } = useVillage();
  const p = programs.find((p) => p.id === id);
  const [done, setDone] = useState<number[]>([]);
  useEffect(() => setDone([]), [id]);
  if (!p) return <NotFound />;
  const earned = passport.stamps.includes(p.id);
  return (
    <section className="container section detail">
      <Link className="text-link" to="/programs">
        <ChevronLeft size={18} />
        {t(["전체 프로그램", "All programs"])}
      </Link>
      <div className="detail-top">
        <Picture index={p.image} />
        <div>
          <span className="eyebrow">
            {t(p.category)} / {p.level}
          </span>
          <h1>{p.title}</h1>
          <p className="lead">{t(p.intro)}</p>
          <div className="detail-facts">
            <span>
              <Clock />
              {p.minutes}
              {t(["분", " min"])}
            </span>
            <span>
              <Users />
              {p.people}
              {t(["명", " people"])}
            </span>
            <span>
              <BookOpen />
              {p.min}–{p.max === 99 ? "Adult" : p.max}
            </span>
          </div>
          <p className="hint">
            {t([
              "모든 운영 정보는 데모용 가상 데이터입니다.",
              "All operational information is fictional demo data.",
            ])}
          </p>
          <Link to={"/reservation?program=" + p.id} className="btn primary">
            {t(["체험 예약 시뮬레이션", "Try reservation"])}
            <ArrowRight />
          </Link>
        </div>
      </div>
      <div className="detail-content">
        <div>
          <h2>{t(["교육 목표", "Learning objective"])}</h2>
          <p>{t(p.goal)}</p>
          <h2>{t(["핵심 영어 표현", "Useful English expressions"])}</h2>
          {p.expressions.map((e) => (
            <blockquote key={e}>{e}</blockquote>
          ))}
        </div>
        <div className="mission-panel">
          <h2>{t(["나의 체험 미션", "Your experience missions"])}</h2>
          <p>
            {t([
              "표현을 연습한 후 각 미션을 체크하세요.",
              "Practice the expressions, then check off each mission.",
            ])}
          </p>
          {p.missions.map((m, i) => (
            <label className="mission-check" key={i}>
              <input
                type="checkbox"
                checked={earned || done.includes(i)}
                disabled={earned}
                onChange={() =>
                  setDone((a) =>
                    a.includes(i) ? a.filter((x) => x !== i) : [...a, i],
                  )
                }
              />
              {t(m)}
            </label>
          ))}
          <button
            className="btn primary"
            disabled={earned || done.length !== p.missions.length}
            onClick={() => setPassport(addStamp(passport, p.id))}
          >
            {earned ? <CheckCircle2 /> : <Stamp />}
            {earned
              ? t(["스탬프 획득 완료", "Stamp collected"])
              : t(["미션 완료 · 스탬프 받기", "Complete and collect stamp"])}
          </button>
          <AnimatePresence>
            {earned && (
              <motion.p
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="success"
                role="status"
              >
                {t([
                  "축하합니다! 여권에 스탬프가 저장됐어요.",
                  "Congratulations! Your stamp is saved.",
                ])}
              </motion.p>
            )}
          </AnimatePresence>
          <Link className="text-link" to="/passport">
            {t(["나의 여권", "My passport"])}
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
function VillageMap({ compact = false }: { compact?: boolean }) {
  const { t } = useVillage();
  const [selected, setSelected] = useState("square");
  const [zoom, setZoom] = useState(1);
  const place = places.find((p) => p.id === selected)!;
  const program = programs.find((p) => p.id === place.program);
  return (
    <div className="map-layout">
      <div className="map-card">
        <div className="map-scroller">
          <div
            className="map-surface"
            style={{
              width: zoom * 100 + "%",
              minWidth: zoom * 560,
              height: zoom * 430,
            }}
          >
            <div className="map-river" />
            <div className="map-road road-one" />
            <div className="map-road road-two" />
            <div className="map-road road-three" />
            <div className="map-road road-four" />
            <div className="map-plaza" />
            <div className="map-trees">
              ♣ ♣ ♣ ♣ ♣<br />♣ ♣ ♣ ♣
            </div>
            {places.map((p) => (
              <button
                key={p.id}
                className={"map-pin " + (selected === p.id ? "selected" : "")}
                style={{ left: p.x + "%", top: p.y + "%" }}
                onClick={() => setSelected(p.id)}
                aria-pressed={selected === p.id}
                aria-label={p.title}
              >
                <span>{p.icon}</span>
                <small>{p.title}</small>
              </button>
            ))}
          </div>
        </div>
        <div className="map-controls">
          <button
            aria-label={t(["확대", "Zoom in"])}
            onClick={() => setZoom((z) => Math.min(1.8, z + 0.2))}
            disabled={zoom >= 1.8}
          >
            <Plus />
          </button>
          <button
            aria-label={t(["축소", "Zoom out"])}
            onClick={() => setZoom((z) => Math.max(1, z - 0.2))}
            disabled={zoom <= 1}
          >
            <Minus />
          </button>
        </div>
        <div className="map-sign">
          <Compass size={20} />
          <span>VILLAGE MAP</span>
        </div>
      </div>
      <div className="map-detail">
        {program ? (
          <Picture index={program.image} />
        ) : (
          <img
            src={asset("village.png")}
            alt="Village concept"
            loading="lazy"
          />
        )}
        <div>
          <span className="eyebrow">
            {t(["선택한 장소", "Selected destination"])}
          </span>
          <h3>{place.title}</h3>
          <p>{t(place.desc)}</p>
          {program && (
            <Link className="text-link" to={"/programs/" + program.id}>
              {program.title}
              <ArrowRight size={17} />
            </Link>
          )}
          {compact ? (
            <Link className="btn primary" to="/map">
              {t(["전체 지도", "Full village map"])}
              <ArrowRight size={17} />
            </Link>
          ) : (
            <label>
              {t(["장소 선택", "Select a destination"])}
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
              >
                {places.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      </div>
    </div>
  );
}
function MapPage() {
  const { t } = useVillage();
  return (
    <>
      <PageIntro
        label="VILLAGE MAP"
        title={["마을을 탐험하세요", "Explore the village"]}
        desc={[
          "지도에서 장소를 선택해 관련 체험을 만나보세요.",
          "Select a destination to discover its related experiences.",
        ]}
      />
      <section className="container section">
        <VillageMap />
        <h2 className="space-top">
          {t(["마을의 모든 명소", "All destinations"])}
        </h2>
        <div className="destination-grid">
          {places.map((p) => (
            <article className="course" key={p.id}>
              <span className="place-symbol">{p.icon}</span>
              <h3>{p.title}</h3>
              <p>{t(p.desc)}</p>
              {p.program && (
                <Link className="text-link" to={"/programs/" + p.program}>
                  {t(["체험 보기", "View experience"])}
                  <ArrowRight size={16} />
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
function PassportPage() {
  const { t, passport, setPassport } = useVillage();
  const [name, setName] = useState(passport.nickname);
  const s = stats(passport);
  const all = passport.stamps.length === programs.length;
  return (
    <>
      <PageIntro
        label="MY ENGLISH PASSPORT"
        title={["나만의 영어 여권", "Your English passport"]}
        desc={[
          "미션을 완료하고 스탬프와 경험치를 쌓아보세요.",
          "Complete missions, collect stamps and earn experience.",
        ]}
      />
      <section className="container section passport-page">
        <div className="passport-main">
          <div className="passport-top">
            <Compass size={42} />
            <span>
              ENGLISH
              <br />
              PASSPORT
            </span>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setPassport({ ...passport, nickname: name.trim() });
            }}
            className="name-form"
          >
            <label>
              {t(["닉네임 (실명 불필요)", "Nickname (no real name needed)"])}
              <input
                value={name}
                maxLength={24}
                onChange={(e) => setName(e.target.value)}
                placeholder="Adventure Explorer"
              />
            </label>
            <button className="btn gold" type="submit">
              {t(["저장", "Save"])}
            </button>
          </form>
          <h2>{passport.nickname || "Adventure Explorer"}</h2>
          <div className="passport-metrics">
            <div>
              <strong>{passport.stamps.length}/8</strong>
              <small>{t(["스탬프", "Stamps"])}</small>
            </div>
            <div>
              <strong>{s.xp}</strong>
              <small>XP</small>
            </div>
            <div>
              <strong>{s.level}</strong>
              <small>Level</small>
            </div>
          </div>
          <div className="progress-track">
            <div style={{ width: s.progress + "%" }} />
          </div>
          <p>
            {s.progress}% {t(["완료", "complete"])}
          </p>
          <div className="stamp-grid">
            {programs.map((p) => (
              <Link
                key={p.id}
                to={"/programs/" + p.id}
                className={
                  passport.stamps.includes(p.id) ? "stamp earned" : "stamp"
                }
              >
                <Stamp />
                <strong>{p.title}</strong>
                <small>
                  {passport.stamps.includes(p.id)
                    ? t(["획득", "Collected"])
                    : t(["미션 시작", "Start mission"])}
                </small>
              </Link>
            ))}
          </div>
        </div>
        <aside>
          <h2>{t(["나의 업적", "Your achievements"])}</h2>
          {[
            {
              title: ["첫 번째 모험", "First Adventure"] as Pair,
              condition: passport.stamps.length > 0,
              desc: ["첫 스탬프 획득", "Collect your first stamp"] as Pair,
            },
            {
              title: ["세계 탐험가", "World Explorer"] as Pair,
              condition: passport.stamps.length >= 4,
              desc: ["스탬프 4개 획득", "Collect four stamps"] as Pair,
            },
            {
              title: ["영어 마스터", "English Master"] as Pair,
              condition: all,
              desc: ["모든 미션 완료", "Complete all missions"] as Pair,
            },
            {
              title: ["퀴즈 챔피언", "Quiz Champion"] as Pair,
              condition: Object.values(passport.scores).some((s) => s === 5),
              desc: ["퀴즈 만점 획득", "Get a perfect quiz score"] as Pair,
            },
          ].map((a) => (
            <div
              className={"achievement " + (a.condition ? "achieved" : "")}
              key={a.title[0]}
            >
              <Trophy />
              <div>
                <strong>{t(a.title)}</strong>
                <p>{t(a.desc)}</p>
              </div>
              {a.condition && <Check size={18} />}
            </div>
          ))}
          <button
            className="btn primary"
            disabled={!all}
            onClick={() => window.print()}
          >
            <Printer size={17} />
            {t(["수료증 출력", "Print certificate"])}
          </button>
          <p className="hint">
            {t([
              "모든 스탬프를 모으면 수료증을 출력할 수 있습니다.",
              "Collect every stamp to unlock your certificate.",
            ])}
          </p>
        </aside>
        {all && (
          <div className="certificate">
            <Compass size={60} />
            <h1>Certificate of Adventure</h1>
            <p>
              {t(["이 수료증은 다음 탐험가에게 수여됩니다.", "Awarded to"])}
            </p>
            <h2>{passport.nickname || "Adventure Explorer"}</h2>
            <p>English Adventure Village · 8/8 Missions</p>
            <p>{t(["가상 체험 수료증", "Fictional experience certificate"])}</p>
          </div>
        )}
      </section>
    </>
  );
}
function Quiz() {
  const { t, passport, setPassport } = useVillage();
  const [level, setLevel] = useState<Level | null>(null);
  const [i, setI] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const qs = questions.filter((q) => q.level === level);
  const current = qs[i];
  function start(l: Level) {
    setLevel(l);
    setI(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }
  function next() {
    if (!level) return;
    if (i + 1 === qs.length) {
      setFinished(true);
      setPassport({
        ...passport,
        scores: {
          ...passport.scores,
          [level]: Math.max(passport.scores[level] || 0, score),
        },
      });
    } else {
      setI(i + 1);
      setSelected(null);
    }
  }
  return (
    <>
      <PageIntro
        label="ENGLISH QUIZ"
        title={["영어 실력을 탐험하세요", "Explore your English skills"]}
        desc={[
          "다섯 가지 유형의 퀴즈로 실력을 확인해 보세요.",
          "Test your skills with five question types.",
        ]}
      />
      <section className="container section quiz-section">
        {!level ? (
          <div className="course-grid">
            {(["Beginner", "Intermediate", "Advanced"] as Level[]).map(
              (l, i) => (
                <article className="course" key={l}>
                  <BookOpen />
                  <h2>{l}</h2>
                  <p>
                    {t([
                      [
                        "기초 회화와 단어",
                        "기본 문법과 실용 영어",
                        "고급 표현과 문법",
                      ][i],
                      [
                        "Basic conversation and vocabulary",
                        "Practical English and grammar",
                        "Advanced expressions and grammar",
                      ][i],
                    ])}
                  </p>
                  <p>
                    {t(["최고 점수", "Best score"])}:{" "}
                    {passport.scores[l] ?? "—"}/5
                  </p>
                  <button className="btn primary" onClick={() => start(l)}>
                    {t(["퀴즈 시작", "Start quiz"])}
                    <ArrowRight />
                  </button>
                </article>
              ),
            )}
          </div>
        ) : finished ? (
          <div className="quiz-panel center">
            <Trophy size={55} />
            <h2>{t(["퀴즈 완료!", "Quiz complete!"])}</h2>
            <div className="big-score">
              {score}/{qs.length}
            </div>
            <p>
              {t([
                "최고 점수가 여권에 저장되었습니다.",
                "Your best score is saved in your passport.",
              ])}
            </p>
            <button className="btn primary" onClick={() => setLevel(null)}>
              {t(["난이도 선택", "Choose level"])}
            </button>
            <Link className="text-link" to="/passport">
              {t(["여권 보기", "View passport"])}
              <ArrowRight />
            </Link>
          </div>
        ) : (
          <div className="quiz-panel">
            <div className="quiz-top">
              <button className="text-link" onClick={() => setLevel(null)}>
                <ChevronLeft />
                {t(["난이도 선택", "Choose level"])}
              </button>
              <span>
                {level} · {i + 1}/{qs.length}
              </span>
            </div>
            <div className="progress-track">
              <div style={{ width: ((i + 1) / qs.length) * 100 + "%" }} />
            </div>
            <span className="eyebrow">{t(current.kind)}</span>
            <h2>{t(current.prompt)}</h2>
            <div className="answers">
              {current.answers.map((a, j) => (
                <button
                  key={a}
                  disabled={selected !== null}
                  className={
                    selected !== null
                      ? j === current.correct
                        ? "correct"
                        : selected === j
                          ? "incorrect"
                          : ""
                      : ""
                  }
                  onClick={() => {
                    setSelected(j);
                    if (j === current.correct) setScore((s) => s + 1);
                  }}
                >
                  <span>{String.fromCharCode(65 + j)}</span>
                  {a}
                  {selected !== null && j === current.correct && <Check />}
                </button>
              ))}
            </div>
            {selected !== null && (
              <div role="status" className="feedback">
                <strong>
                  {selected === current.correct
                    ? t(["정답입니다!", "Correct!"])
                    : t(["다음에는 맞힐 수 있어요.", "Keep practicing!"])}
                </strong>
                <p>{t(current.explanation)}</p>
                <button className="btn primary" onClick={next}>
                  {i + 1 === qs.length
                    ? t(["결과 보기", "See results"])
                    : t(["다음 문제", "Next question"])}
                  <ArrowRight />
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </>
  );
}
function Gallery() {
  const { t } = useVillage();
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <>
      <PageIntro
        label="GALLERY"
        title={["모험의 순간들", "Moments of adventure"]}
        desc={[
          "창작된 가상 영어마을의 공간을 만나보세요.",
          "Explore original concept imagery of the fictional village.",
        ]}
      />
      <section className="container section">
        <button className="gallery-hero" onClick={() => setActive(8)}>
          <img src={asset("village.png")} alt="Global Town Square" />
          <span>
            Global Town Square <ArrowUpRight />
          </span>
        </button>
        <div className="program-grid gallery-grid">
          {programs.map((p) => (
            <button
              className="gallery-item"
              key={p.id}
              onClick={() => setActive(p.image)}
            >
              <Picture index={p.image} />
              <span>
                {p.title}
                <ArrowUpRight size={16} />
              </span>
            </button>
          ))}
        </div>
      </section>
      {active !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t(["사진 확대", "View image"])}
          onClick={() => setActive(null)}
        >
          <button
            className="close-lightbox"
            autoFocus
            onClick={() => setActive(null)}
            aria-label={t(["닫기", "Close"])}
          >
            <X />
          </button>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            {active === 8 ? (
              <img src={asset("village.png")} alt="Global Town Square" />
            ) : (
              <Picture index={active} />
            )}
            <div>
              <button
                aria-label={t(["이전", "Previous"])}
                onClick={() => setActive((active + 8) % 9)}
              >
                <ChevronLeft />
              </button>
              <span>
                {active === 8 ? "Global Town Square" : programs[active].title}
              </span>
              <button
                aria-label={t(["다음", "Next"])}
                onClick={() => setActive((active + 1) % 9)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
function Reservation() {
  const { t } = useVillage();
  const [params] = useSearchParams();
  const [program, setProgram] = useState(
    programs.some((p) => p.id === params.get("program"))
      ? params.get("program")!
      : "",
  );
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [people, setPeople] = useState(1);
  const [step, setStep] = useState(0);
  const steps: Pair[] = [
    ["프로그램", "Program"],
    ["날짜 및 시간", "Date & time"],
    ["인원", "Participants"],
    ["확인", "Review"],
    ["완료", "Complete"],
  ];
  const valid =
    step === 0
      ? !!program
      : step === 1
        ? date >= localDate() && !!time
        : step === 2
          ? people >= 1 && people <= 12
          : validBooking(program, date, time, people);
  return (
    <>
      <PageIntro
        label="RESERVATION DEMO"
        title={["모험을 예약하세요", "Plan your adventure"]}
        desc={[
          "실제 결제나 개인정보 수집이 없는 예약 시뮬레이션입니다.",
          "A reservation simulation. No payment or personal data collection.",
        ]}
      />
      <section className="container section reservation">
        <div className="steps">
          {steps.map((s, i) => (
            <div key={i} className={i <= step ? "active" : ""}>
              <span>{i < step ? <Check size={16} /> : i + 1}</span>
              <small>{t(s)}</small>
            </div>
          ))}
        </div>
        <div className="quiz-panel">
          <span className="demo-notice">
            {t([
              "데모 예약 · 실제 접수되지 않습니다",
              "DEMO · No real reservation",
            ])}
          </span>
          {step === 0 ? (
            <>
              <h2>{t(["프로그램을 선택하세요", "Select a program"])}</h2>
              <div className="booking-programs">
                {programs.map((p) => (
                  <button
                    key={p.id}
                    className={program === p.id ? "chosen" : ""}
                    onClick={() => setProgram(p.id)}
                  >
                    <Picture index={p.image} />
                    <span>{p.title}</span>
                    {program === p.id && <CheckCircle2 />}
                  </button>
                ))}
              </div>
            </>
          ) : step === 1 ? (
            <>
              <h2>
                {t(["날짜와 시간을 선택하세요", "Choose a date and time"])}
              </h2>
              <label>
                {t(["체험 날짜", "Date"])}
                <input
                  type="date"
                  min={localDate()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>
              <label>
                {t(["체험 시간", "Time"])}
                <select value={time} onChange={(e) => setTime(e.target.value)}>
                  <option value="">{t(["시간 선택", "Choose time"])}</option>
                  {["10:00", "11:30", "14:00", "15:30"].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
            </>
          ) : step === 2 ? (
            <>
              <h2>{t(["참여 인원을 선택하세요", "Choose participants"])}</h2>
              <div className="quantity">
                <button
                  onClick={() => setPeople((n) => n - 1)}
                  disabled={people <= 1}
                  aria-label={t(["인원 감소", "Decrease participants"])}
                >
                  <Minus />
                </button>
                <strong>{people}</strong>
                <button
                  onClick={() => setPeople((n) => n + 1)}
                  disabled={people >= 12}
                  aria-label={t(["인원 증가", "Increase participants"])}
                >
                  <Plus />
                </button>
              </div>
            </>
          ) : step === 3 ? (
            <>
              <h2>{t(["예약 내용을 확인하세요", "Review your choices"])}</h2>
              <dl className="booking-summary">
                <dt>{t(["프로그램", "Program"])}</dt>
                <dd>{programs.find((p) => p.id === program)?.title}</dd>
                <dt>{t(["날짜", "Date"])}</dt>
                <dd>{date}</dd>
                <dt>{t(["시간", "Time"])}</dt>
                <dd>{time}</dd>
                <dt>{t(["참여 인원", "Participants"])}</dt>
                <dd>{people}</dd>
              </dl>
            </>
          ) : (
            <div className="center">
              <CheckCircle2 size={64} />
              <h2>{t(["예약 시뮬레이션 완료", "Simulation complete"])}</h2>
              <p>
                {t([
                  "실제 예약은 접수되지 않았습니다. 언제든 다시 체험할 수 있습니다.",
                  "No real reservation was submitted. You can try again anytime.",
                ])}
              </p>
              <button
                className="btn primary"
                onClick={() => {
                  setStep(0);
                  setProgram("");
                  setDate("");
                  setTime("");
                  setPeople(1);
                }}
              >
                {t(["새 예약 체험", "Start again"])}
              </button>
            </div>
          )}
          {step < 4 && (
            <div className="booking-nav">
              <button
                className="btn outline"
                disabled={step === 0}
                onClick={() => setStep((s) => s - 1)}
              >
                <ChevronLeft />
                {t(["이전", "Back"])}
              </button>
              <button
                className="btn primary"
                disabled={!valid}
                onClick={() => setStep((s) => s + 1)}
              >
                {step === 3
                  ? t(["시뮬레이션 완료", "Complete simulation"])
                  : t(["다음", "Next"])}
                <ArrowRight />
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
function Notice() {
  const { t } = useVillage();
  return (
    <>
      <PageIntro
        label="NOTICE"
        title={["마을 소식", "Village news"]}
        desc={[
          "가상 프로젝트의 업데이트와 이용 안내입니다.",
          "Updates and information about the fictional project.",
        ]}
      />
      <section className="container section faq-list">
        {[
          {
            title: [
              "영어마을 데모 공개 안내",
              "Welcome to the village demo",
            ] as Pair,
            body: [
              "이 사이트는 가상의 영어마을 체험 프로젝트입니다. 프로그램, 지도, 여권, 퀴즈와 예약을 둘러볼 수 있습니다.",
              "This fictional village includes programs, map, passport, quizzes and simulated reservations.",
            ] as Pair,
          },
          {
            title: ["디지털 여권 이용 안내", "Digital passport guide"] as Pair,
            body: [
              "체험 상세 화면에서 미션을 완료한 뒤 스탬프를 획득하세요.",
              "Complete a program’s missions to collect a stamp.",
            ] as Pair,
          },
        ].map((n) => (
          <details key={n.title[0]}>
            <summary>
              {t(n.title)}
              <ChevronDown />
            </summary>
            <p>{t(n.body)}</p>
          </details>
        ))}
      </section>
    </>
  );
}
function FAQ() {
  return (
    <>
      <PageIntro
        label="FAQ"
        title={["궁금한 점이 있나요?", "How can we help?"]}
        desc={[
          "영어마을 체험에 대한 자주 묻는 질문입니다.",
          "Frequently asked questions about the village experience.",
        ]}
      />
      <section className="container section">
        <FaqList />
      </section>
    </>
  );
}
function NotFound() {
  const { t } = useVillage();
  return (
    <div className="container section empty">
      <Compass size={60} />
      <h1>404</h1>
      <h2>{t(["길을 잃으셨나요?", "Lost your way?"])}</h2>
      <Link className="btn primary" to="/">
        {t(["마을로 돌아가기", "Return to the village"])}
        <ArrowRight />
      </Link>
    </div>
  );
}
function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}
export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return localStorage.getItem("eav-lang") === "en" ? "en" : "ko";
    } catch {
      return "ko";
    }
  });
  const [passport, setPassport] = useState<Passport>(() => {
    try {
      return safePassport(localStorage.getItem("eav-passport"));
    } catch {
      return safePassport(null);
    }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("eav-lang", lang);
    } catch {
      /* storage disabled */
    }
  }, [lang]);
  useEffect(() => {
    try {
      localStorage.setItem("eav-passport", JSON.stringify(passport));
    } catch {
      /* storage disabled */
    }
  }, [passport]);
  const t = (p: Pair) => tr(lang, p);
  return (
    <Ctx.Provider value={{ lang, t, passport, setPassport }}>
      <MotionConfig reducedMotion="user">
        <ScrollTop />
        <a
          className="skip-link"
          href="#main-content"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("main-content")?.focus();
          }}
        >
          {t(["본문 바로가기", "Skip to content"])}
        </a>
        <Header lang={lang} setLang={setLang} />
        <main id="main-content" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/programs/:id" element={<ProgramDetail />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/passport" element={<PassportPage />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/reservation" element={<Reservation />} />
            <Route path="/notice" element={<Notice />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </MotionConfig>
    </Ctx.Provider>
  );
}
