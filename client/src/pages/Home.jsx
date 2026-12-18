import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";

/* All copy is placeholder unless taken from the brief. Search "TODO: real content". */

const FOUNDER_NAME = "Rohit Jain";

/* TODO: real portrait at client/public/founder-portrait.webp */
const FOUNDER_PORTRAIT = "/founder-portrait.webp";

const FOUNDER_ROLES = [
  "Entrepreneur",
  "Investor",
  "Business Consultant",
  "Trading Mentor",
];

const FOUNDER_STATS = [
  { v: "10+", l: "Years of market experience", d: "Indian equities and forex" },
  {
    v: "30+",
    l: "Business associations",
    d: "Worked with, consulted or invested",
  },
  { v: "2×", l: "TEDx performer", d: "Ideas shared on the TEDx stage" },
  { v: "2.6M+", l: "Digital community", d: "Across social platforms" },
];

const EXPERTISE = [
  "Technical Analysis",
  "Price Action",
  "Market Structure",
  "Risk Management",
  "Trading Psychology",
  "Futures & Options",
  "Gold & Currency Pairs",
  "Capital Management",
  "Business Consulting",
  "Import–Export",
];

/* TODO: real photos — client/public/founder-1 … founder-3 */
const SLIDES = [
  {
    img: "/founder-1.webp",
    kicker: "From learning the market",
    title: "to building a trading community",
    body: "What started with a curious mind and a passion for the financial markets has grown into years of experience, research and real market learning.",
  },
  {
    img: "/founder-2.webp",
    kicker: "Ten years",
    title: "of live market experience",
    body: "Every strategy taught has been traded with real capital first. The wins and the losses both shaped the framework we teach today.",
  },
  {
    img: "/founder-3.webp",
    kicker: "Teaching across",
    title: "India, the UAE and beyond",
    body: "Students across multiple regions, all working from the same system — one approach, applied the same way every time.",
  },
];

const I = {
  arrow: "M5 12h13M12 5l7 7-7 7",
  book: "M4 4.5A2.5 2.5 0 0 1 6.5 2H20v16H6.5A2.5 2.5 0 0 0 4 20.5zM4 19.5V4.5",
  play: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 8.5l6 3.5-6 3.5z",
  cpu: "M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2M6 6h12v12H6zM10 10h4v4h-4z",
  users:
    "M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M22 20v-1.5a4 4 0 0 0-3-3.9M16 4.1a4 4 0 0 1 0 7.8",
  quote:
    "M9 7H5.5A2.5 2.5 0 0 0 3 9.5V13h6V7zM9 13c0 2.8-1.6 4.6-4 5M21 7h-3.5A2.5 2.5 0 0 0 15 9.5V13h6V7zM21 13c0 2.8-1.6 4.6-4 5",
  chev: "M6 9l6 6 6-6",
  alert:
    "M12 9.2v4.4M12 17.2h.01M10.3 3.9L2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  left: "M15 6l-6 6 6 6",
  right: "M9 6l6 6-6 6",
  seed: "M12 21v-7M12 14c0-3.3-2.7-6-6-6 0 3.3 2.7 6 6 6zM12 14c0-3.9 3.1-7 7-7 0 3.9-3.1 7-7 7z",
  target:
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  bank: "M3 10h18M4 10v9M9 10v9M15 10v9M20 10v9M2 21h20M12 2.5L21.5 8h-19z",
  globe:
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.3 2.4 3.5 5.4 3.5 9s-1.2 6.6-3.5 9c-2.3-2.4-3.5-5.4-3.5-9S9.7 5.4 12 3z",
  peak: "M2 20h20L14.5 6l-3.2 6-2-3z",
  flag: "M5 21V4M5 4h11l-2 3.5L16 11H5",
  star: "M12 2.6l2.85 5.9 6.45.92-4.67 4.5 1.11 6.4L12 17.3l-5.74 3.02 1.11-6.4L2.7 9.42l6.45-.92z",
  check: "M20 6L9 17l-5-5",
  trophy:
    "M8 21h8M12 17.5V21M6.5 3h11v5.5a5.5 5.5 0 0 1-11 0zM6.5 5H4a2.5 2.5 0 0 0 2.5 4.5M17.5 5H20a2.5 2.5 0 0 1-2.5 4.5",
  shield: "M12 22s8-3.5 8-10V5.5L12 2 4 5.5V12c0 6.5 8 10 8 10zM9 12l2 2 4-4",
  brain:
    "M9.5 3A3.5 3.5 0 0 0 6 6.5v.6A3 3 0 0 0 4 10a3 3 0 0 0 1 2.2A3 3 0 0 0 6 17a3.5 3.5 0 0 0 3.5 3.5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM14.5 3A3.5 3.5 0 0 1 18 6.5v.6a3 3 0 0 1 2 2.9 3 3 0 0 1-1 2.2 3 3 0 0 1-1 4.8 3.5 3.5 0 0 1-3.5 3.5c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2z",
  scale: "M12 3v18M7 21h10M12 6L5 9l3.5 5L12 9l3.5 5L19 9z",
  eye: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  refresh: "M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6",
  chat: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  spark: "M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z",
};

const Ico = ({ d, size = 22, fill = "none", sw = 1.6 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill={fill}
    stroke={fill === "none" ? "currentColor" : "none"}
    strokeWidth={sw}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

/* ── JOURNEY ──
   x    = column centre, % across the band
   node = curve height at that x, % up from the band base  */
const JOURNEY = [
  {
    y: "2016",
    t: "The Beginning",
    d: "Rohit Jain began his journey in financial markets with curiosity, limited resources, and a strong desire to understand how markets operate. The early stage involved extensive observation, self-learning, and practical experimentation.",
    icon: I.seed,
    img: "/journey-1.webp",
    x: 8.33,
    node: 12,
  },
  {
    y: "2017",
    t: "Building the Foundation",
    d: "He started studying charts, price action, market structure, order types, and trading behaviour more seriously. Long hours of learning and regular market participation helped him develop a stronger foundation.",
    icon: I.book,
    img: "/journey-2.webp",
    x: 25,
    node: 18,
  },
  {
    y: "2019",
    t: "Lessons Through Experience",
    d: "Profits, losses, mistakes, and changing market conditions taught him that trading success depends on much more than finding an entry.",
    icon: I.target,
    img: "/journey-3.webp",
    x: 41.67,
    node: 27,
  },
  {
    y: "2021",
    t: "Sharing Knowledge",
    d: "After gaining years of practical experience, Rohit began sharing his knowledge with a growing group of aspiring traders. His objective was to simplify complex trading concepts and help beginners avoid common mistakes.",
    icon: I.users,
    img: "/journey-4.webp",
    x: 58.33,
    node: 38.5,
  },
  {
    y: "2023",
    t: "Building the Academy",
    d: "Rohit established Nishkam Trading Academy to create a structured learning ecosystem for Indian stock-market and forex traders. The academy brought education, mentoring, research, and community learning together under one platform.",
    icon: I.bank,
    img: "/journey-5.webp",
    x: 75,
    node: 54,
  },
  {
    y: "2026",
    t: "Expanding the Mission",
    d: "The academy continued expanding its educational programs, online learning sessions, trading resources, community support, and market-focused initiatives for students from India, the UAE, and other regions.",
    icon: I.globe,
    img: null,
    x: 91.67,
    node: 74,
  },
];

/* ── AWARDS ── */
const AWARDS = [
  {
    n: "01",
    y: "2020",
    t1: "EXCELLENCE",
    t3: "IN TRADING",
    body: "Presented in recognition of outstanding knowledge, discipline and consistent performance in financial markets, along with a valuable contribution to trading education and mentorship.",
    quote:
      "Successful trading is built on discipline, patience and responsible risk management.",
    img: "/award-1.webp",
  },
  {
    n: "02",
    y: "2021",
    t1: "EMERGING",
    t2: "ENTREPRENEUR",
    t3: "AWARD",
    body: "Honoured for demonstrating an innovative entrepreneurial vision, building impactful ventures and inspiring aspiring entrepreneurs to transform their ideas into successful businesses.",
    quote:
      "Entrepreneurship is about creating opportunities, solving problems and empowering others to grow.",
    img: "/award-5.webp",
  },
  {
    n: "03",
    y: "2022",
    t1: "BUSINESS",
    t2: "LEADERSHIP",
    t3: "AWARD",
    body: "Recognised for exceptional business leadership, strategic thinking and contributions to the growth of multiple ventures across trading, consulting and international business.",
    quote:
      "True leadership is measured by the value we create and the people we empower.",
    img: "/award-3.webp",
  },
  {
    n: "04",
    y: "2023",
    t1: "EXCELLENCE IN MENTORSHIP",
    body: "Presented in recognition of dedicated mentorship and commitment to providing practical financial and business education to traders, entrepreneurs and aspiring professionals.",
    quote:
      "Knowledge becomes powerful when it is shared with the purpose of helping others succeed.",
    org: "Awarding body",
    img: "/award-4.webp",
  },
  {
    n: "05",
    y: "2024",
    t1: "CHAMPIONS",
    t2: "OF CHANGE",
    t3: "AWARD",
    body: "Rohit Jain was honoured with the prestigious Champions of Change Award at Kushabhau Thakre Hall, Bhopal, in recognition of his dedicated contribution to social service, entrepreneurship and startup development.",
    quote:
      "Empowering entrepreneurs and serving society are essential steps towards building a stronger and self-reliant India.",
    org: "Presented by the Honourable Governor of Madhya Pradesh, Shri Mangubhai C. Patel",
    img: "/award-5-jpeg.webp",
  },
];

/* ── ACHIEVEMENTS — verified, from the brief ── */
const ACHIEVEMENTS = [
  {
    icon: I.target,
    v: "10+",
    t: "Years of Market Experience",
    d: "More than a decade of practical exposure to Indian and international financial markets.",
  },
  {
    icon: I.bank,
    v: "30+",
    t: "Business Associations",
    d: "Working with, consulting or investing across more than thirty companies and ventures.",
  },
  {
    icon: I.users,
    v: "2×",
    t: "TEDx Performer",
    d: "Recognised for sharing ideas and experience through the TEDx platform on two occasions.",
  },
  {
    icon: I.globe,
    v: "2.6M+",
    t: "Digital Community",
    d: "A large online audience built through business, education and financial-market content.",
  },
];

/* ── CORE VALUES — all six, from the brief ── */
const VALUES = [
  {
    icon: I.book,
    t: "Knowledge",
    d: "We believe every trading decision should begin with proper education and market understanding.",
  },
  {
    icon: I.scale,
    t: "Discipline",
    d: "A good strategy produces results only when it is followed with patience and consistency.",
  },
  {
    icon: I.shield,
    t: "Risk Management",
    d: "Capital protection is more important than chasing quick profits.",
  },
  {
    icon: I.eye,
    t: "Transparency",
    d: "Trading involves financial risk. We communicate both its opportunities and realities responsibly.",
  },
  {
    icon: I.users,
    t: "Community",
    d: "Students learn faster when they are supported by mentors and a serious learning community.",
  },
  {
    icon: I.refresh,
    t: "Continuous Improvement",
    d: "Markets continuously evolve. Therefore, traders must keep learning, analysing, and adapting.",
  },
];

/* ── WHY CHOOSE — all eight, from the brief ── */
const WHY_CHOOSE = [
  {
    icon: I.target,
    t: "Practical Market Education",
    d: "Our programs focus on the application of concepts rather than theory alone.",
  },
  {
    icon: I.seed,
    t: "Beginner-Friendly Learning",
    d: "Complex financial concepts are explained in simple and understandable language.",
  },
  {
    icon: I.trophy,
    t: "Experienced Mentorship",
    d: "Learn from more than 10 years of practical market experience.",
  },
  {
    icon: I.shield,
    t: "Risk-First Approach",
    d: "Students are taught to protect capital, control risk, and avoid emotionally driven decisions.",
  },
  {
    icon: I.globe,
    t: "Indian and Global Markets",
    d: "The academy covers Indian equities, forex, gold, currency pairs, and broader market concepts.",
  },
  {
    icon: I.brain,
    t: "Trading Psychology",
    d: "We help students understand fear, greed, overtrading, revenge trading, and other emotional challenges.",
  },
  {
    icon: I.chat,
    t: "Community Support",
    d: "Students become part of a learning community where they can receive updates, guidance, and educational support.",
  },
  {
    icon: I.cpu,
    t: "Technology and Trading Tools",
    d: "The academy works on market-research resources and technology-based tools designed to support analysis and informed decision-making.",
  },
];

/* ── TESTIMONIALS — TODO: real content ── */
const TESTIMONIALS = [
  {
    n: "Rahul Mehta",
    r: "Student · 2023 cohort",
    loc: "Delhi",
    s: 5,
    q: "The risk module alone changed how I trade. I stopped blowing accounts within two months — not because I found better entries, but because I finally had rules I'd follow on a bad day.",
  },
  {
    n: "Priya Sharma",
    r: "Student · 2024 cohort",
    loc: "Mumbai",
    s: 5,
    q: "First place I've seen a teacher show their losing trades. That's what made me trust everything else in the programme.",
  },
  {
    n: "Arjun Kapoor",
    r: "Sub IB partner",
    loc: "Dubai",
    s: 5,
    q: "Payouts are clear and on time. No chasing, no surprises buried in the reporting. As a partner that's all I actually need.",
  },
  {
    n: "Sneha Iyer",
    r: "Student · 2023 cohort",
    loc: "Bengaluru",
    s: 5,
    q: "I came in having never placed a trade. The first modules assume exactly that, so I never felt like I was catching up to everyone else.",
  },
  {
    n: "Vikram Singh",
    r: "Advanced track",
    loc: "London",
    s: 5,
    q: "The algo isn't a black box. Every rule it follows was taught in class first, so I can audit why it did what it did. That transparency is rare.",
  },
  {
    n: "Ananya Desai",
    r: "Student · 2024 cohort",
    loc: "Pune",
    s: 5,
    q: "Four hours a week alongside a full-time job. The recorded sessions meant the schedule bent around me instead of the other way round.",
  },
  {
    n: "Karan Malhotra",
    r: "Student · 2022 cohort",
    loc: "Dubai",
    s: 5,
    q: "Two years in and I still use the trade journal template from the early modules every single session. Simple thing, enormous difference.",
  },
  {
    n: "Meera Nair",
    r: "Student · 2024 cohort",
    loc: "Kochi",
    s: 5,
    q: "No signals, no hype, no promises of monthly returns. After three other courses that sold exactly that, this was the one that actually taught me something.",
  },
  {
    n: "Rohan Gupta",
    r: "Sub IB partner",
    loc: "Jaipur",
    s: 5,
    q: "The referral structure is clear and written down. I knew what to expect before I sent a single person their way.",
  },
  {
    n: "Aisha Khan",
    r: "Student · 2023 cohort",
    loc: "Dubai",
    s: 5,
    q: "The live sessions are the real value. Watching charts read in real time, including the setups that didn't work out, taught me more than any recording could.",
  },
  {
    n: "Sameer Joshi",
    r: "Advanced track",
    loc: "Ahmedabad",
    s: 5,
    q: "I'd been trading five years and still learned things in the psychology module I'd never had anyone articulate properly before.",
  },
  {
    n: "Divya Reddy",
    r: "Student · 2025 cohort",
    loc: "Hyderabad",
    s: 5,
    q: "Asked for a refund in week one because I panicked. They processed it without a single push-back — then I re-enrolled a month later. That's why I trust them.",
  },
];

/* ── PROGRAMS — from the brief ── */
const OFFERINGS = [
  {
    icon: I.book,
    t: "Free Trading Education",
    d: "Beginner-friendly sessions covering the fundamentals of Indian and international financial markets.",
  },
  {
    icon: I.play,
    t: "Live-Market Learning",
    d: "Practical explanations using real charts and current conditions, for educational purposes.",
  },
  {
    icon: I.cpu,
    t: "Trading Tools & Resources",
    d: "Selected analytical tools and structured materials developed from practical market experience.",
  },
  {
    icon: I.users,
    t: "Sub-IB Partnership",
    d: "Partnership opportunities for educators, creators and community leaders, subject to broker terms.",
  },
];

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const els = ref.current?.querySelectorAll("[data-rv]");
    if (!els?.length) return;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.06, rootMargin: "0px 0px -50px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

/* one marquee row — content rendered twice for a seamless loop */
function TsRow({ items, reverse, dur }) {
  const card = (t, i, dup) => (
    <article
      className="ts-card"
      key={`${dup}-${t.n}-${i}`}
      aria-hidden={dup === "b"}
    >
      <span className="ts-mark" aria-hidden="true">
        ”
      </span>
      <div className="ts-stars" aria-label={`${t.s} out of 5`}>
        {Array.from({ length: t.s }).map((_, k) => (
          <Ico key={k} d={I.star} size={13} fill="currentColor" />
        ))}
      </div>
      <p className="ts-q">{t.q}</p>
      <div className="ts-who">
        <span className="ts-av">{t.n.charAt(0)}</span>
        <div className="ts-meta">
          <strong>
            {t.n}
            <i className="ts-tick" title="Verified student">
              <Ico d={I.check} size={9} sw={3.2} />
            </i>
          </strong>
          <span>
            {t.r} · {t.loc}
          </span>
        </div>
      </div>
    </article>
  );

  return (
    <div className={"ts-row" + (reverse ? " rev" : "")}>
      <div className="ts-track" style={{ "--dur": dur }}>
        {items.map((t, i) => card(t, i, "a"))}
        {items.map((t, i) => card(t, i, "b"))}
      </div>
    </div>
  );
}

export default function Home() {
  const root = useReveal();

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const [aw, setAw] = useState(0);
  const [awPaused, setAwPaused] = useState(false);

  const [bad, setBad] = useState({});

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(
      () => setActive((a) => (a + 1) % SLIDES.length),
      6000,
    );
    return () => clearTimeout(id);
  }, [active, paused]);

  useEffect(() => {
    if (awPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setAw((a) => (a + 1) % AWARDS.length), 7000);
    return () => clearTimeout(id);
  }, [aw, awPaused]);

  const go = (i) => {
    setActive((i + SLIDES.length) % SLIDES.length);
    setPaused(true);
  };
  const awGo = (i) => {
    setAw((i + AWARDS.length) % AWARDS.length);
    setAwPaused(true);
  };

  const fail = (k) => setBad((b) => ({ ...b, [k]: true }));

  return (
    <div className="nk" ref={root}>
      <style>{CSS}</style>

      {/* ═══════════ HERO ═══════════ */}
      <Hero />

      {/* ═══════════ FOUNDER — PROFILE ═══════════ */}
      <section className="fp">
        <span className="fp-glow" aria-hidden="true" />

        <div className="fp-in">
          <div className="fp-media" data-rv>
            <div className="fp-frame">
              {!bad.portrait && (
                <img
                  src={FOUNDER_PORTRAIT}
                  alt={FOUNDER_NAME}
                  onError={() => fail("portrait")}
                />
              )}
              <span className="fp-vig" aria-hidden="true" />
            </div>
            <span className="fp-ring" aria-hidden="true" />

            <span className="fp-badge b1">
              <b>10+</b>
              <i>
                Years in
                <br />
                the markets
              </i>
            </span>
            <span className="fp-badge b2">
              <b>2.6M+</b>
              <i>
                Community
                <br />
                worldwide
              </i>
            </span>
          </div>

          <div className="fp-txt" data-rv style={{ transitionDelay: "90ms" }}>
            <span className="fp-kick">Meet the Founder</span>

            <h2>{FOUNDER_NAME}</h2>

            <div className="fp-roles">
              {FOUNDER_ROLES.map((r) => (
                <span className="fp-role" key={r}>
                  {r}
                </span>
              ))}
            </div>

            <p className="fp-lead">
              Founder of Nishkam Trading Academy, with over a decade of
              experience across Indian equities and the forex market — through
              different cycles, changing conditions, profitable phases and
              difficult setbacks.
            </p>

            <p>
              Those real-market experiences shaped his understanding of trading
              and became the foundation of everything the academy teaches. His
              belief is simple: successful trading isn't luck, excitement or
              random tips. It takes knowledge, patience, discipline, emotional
              control, proper risk management and continuous learning.
            </p>

            <p>
              Beyond the markets, Rohit has worked with and invested in more
              than thirty companies across consulting, international trade,
              import–export, digital education and community development. As a
              two-time TEDx performer with a community of over 2.6 million
              people, he uses that reach to educate rather than to sell.
            </p>

            <figure className="fp-quote">
              <span className="fp-qm" aria-hidden="true">
                <Ico d={I.quote} size={18} />
              </span>
              <blockquote>
                Trading is not a shortcut to success. It is a professional skill
                that must be developed through knowledge, discipline, patience
                and responsible risk management.
              </blockquote>
            </figure>

            <div className="fp-tags">
              {EXPERTISE.map((e) => (
                <span className="fp-tag" key={e}>
                  {e}
                </span>
              ))}
            </div>

            <div className="fp-acts">
              <Link to="/contact" className="btn gold">
                Read my full story <Ico d={I.arrow} size={15} />
              </Link>
              <Link to="/free-learning" className="btn line dark">
                Start learning free
              </Link>
            </div>
          </div>
        </div>

        <div className="fp-stats">
          {FOUNDER_STATS.map((s, i) => (
            <div
              className="fp-stat"
              key={s.l}
              data-rv
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <b>{s.v}</b>
              <strong>{s.l}</strong>
              <span>{s.d}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ FOUNDER — OUR STORY ═══════════ */}
      <section className="fd">
        <span className="fd-glow" aria-hidden="true" />
        <div className="fd-in">
          <div className="fd-left" data-rv>
            <div className="fd-frame">
              {SLIDES.map(
                (s, i) =>
                  !bad[`f${i}`] && (
                    <img
                      key={s.img}
                      src={s.img}
                      alt=""
                      className={"fd-img" + (i === active ? " on" : "")}
                      onError={() => fail(`f${i}`)}
                    />
                  ),
              )}
              <span className="fd-corner tl" aria-hidden="true" />
              <span className="fd-corner br" aria-hidden="true" />
              <span className="fd-count">
                <b>{String(active + 1).padStart(2, "0")}</b>
                <i>/</i>
                {String(SLIDES.length).padStart(2, "0")}
              </span>
            </div>

            <div className="fd-thumbs">
              {SLIDES.map((s, i) => (
                <button
                  key={s.img}
                  className={"fd-thumb" + (i === active ? " on" : "")}
                  onClick={() => go(i)}
                  aria-label={`View photo ${i + 1}`}
                >
                  {!bad[`f${i}`] && (
                    <img src={s.img} alt="" onError={() => fail(`f${i}`)} />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="fd-right" data-rv style={{ transitionDelay: "90ms" }}>
            <span className="fd-kick">Our story</span>
            <h2>
              From personal experience
              <br />
              <em>to a learning community</em>
            </h2>

            <div className="fd-stage">
              {SLIDES.map((s, i) => (
                <div
                  key={s.img}
                  className={"fd-slide" + (i === active ? " on" : "")}
                >
                  <h3>
                    {s.kicker} <span>{s.title}</span>
                  </h3>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>

            <div className="fd-bar" aria-hidden="true">
              <i key={active} className={paused ? "hold" : ""} />
            </div>

            <div className="fd-nav">
              <button
                className="fd-arrow"
                onClick={() => go(active - 1)}
                aria-label="Previous"
              >
                <Ico d={I.left} size={16} />
              </button>
              <button
                className="fd-arrow"
                onClick={() => go(active + 1)}
                aria-label="Next"
              >
                <Ico d={I.right} size={16} />
              </button>
              <span className="fd-nav-line" />
            </div>

            <div className="fd-pillars">
              <span className="fd-pillars-l">Built on four pillars</span>
              <div className="fd-pillar-row">
                {[
                  "Market Knowledge",
                  "Risk Management",
                  "Trading Psychology",
                  "Disciplined Execution",
                ].map((p) => (
                  <span className="fd-pillar" key={p}>
                    <Ico d={I.check} size={12} sw={2.6} />
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ MY JOURNEY ═══════════ */}
      <section className="jn">
        <span className="jn-glow" aria-hidden="true" />

        <div className="jn-head" data-rv>
          <span className="jn-kick">— My journey —</span>
          <h2>
            From a Curious Mind to a<br />
            <em>Purpose Driven Mission</em>
          </h2>
          <p>
            A journey of learning, unlearning and relentless execution.
            <br />
            Every step has shaped the way we trade and teach today.
          </p>
        </div>

        {/* ── desktop: curve + photos ── */}
        <div className="jn-scene">
          {/* TODO: mountain at client/public/journey-mountain.webp */}
          <div className="jn-mount" aria-hidden="true" />

          <div className="jn-row jn-text">
            {JOURNEY.map((j, i) => (
              <div
                className="jn-cell"
                key={j.y}
                data-rv
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <span className="jn-y">{j.y}</span>
                <h3>{j.t}</h3>
                <p>{j.d}</p>
              </div>
            ))}
          </div>

          <div className="jn-band">
            <svg
              className="jn-curve"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="jnLine" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7C5B12" />
                  <stop offset="42%" stopColor="#D89B31" />
                  <stop offset="100%" stopColor="#FFE7B0" />
                </linearGradient>
              </defs>
              <path
                className="jn-path"
                d="M0,90 C10,88.5 18,86 28,81 C40,75 50,68 62,58 C74,48 84,36 92,26 C95,21 98,15 100,10"
                fill="none"
                stroke="url(#jnLine)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
              />
            </svg>

            <span className="jn-tip" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="30"
                height="30"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 19L19 5M9 5h10v10" />
              </svg>
            </span>

            {JOURNEY.map((j, i) => (
              <span
                className="jn-stem"
                key={"s" + j.y}
                aria-hidden="true"
                data-rv
                style={{
                  left: `${j.x}%`,
                  height: `${j.node}%`,
                  transitionDelay: `${300 + i * 110}ms`,
                }}
              />
            ))}

            {JOURNEY.map((j, i) => (
              <span
                className="jn-node"
                key={j.y}
                data-rv
                style={{
                  left: `${j.x}%`,
                  bottom: `${j.node}%`,
                  transitionDelay: `${240 + i * 110}ms`,
                }}
              >
                <span className="jn-ring">
                  <Ico d={j.icon} size={20} />
                </span>
              </span>
            ))}
          </div>

          <div className="jn-row jn-photos">
            {JOURNEY.map((j, i) => (
              <div className="jn-cell" key={j.y}>
                {j.img !== null && (
                  <div
                    className={"jn-shot" + (bad[`j${i}`] ? " ph" : "")}
                    data-rv
                    style={{ transitionDelay: `${400 + i * 80}ms` }}
                  >
                    {!bad[`j${i}`] && (
                      <img src={j.img} alt="" onError={() => fail(`j${i}`)} />
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── mobile: vertical climb, base camp → summit ── */}
        <div className="jn-mob">
          <div className="jn-mtrack" aria-hidden="true">
            <span className="jn-mline" />
          </div>

          {/* <div className="jn-mmark start" data-rv>
            <span className="jn-mmark-dot" aria-hidden="true" />
            <span className="jn-mmark-t">Base camp</span>
          </div> */}

          {JOURNEY.map((j, i) => (
            <article
              className={"jn-mstep" + (i === JOURNEY.length - 1 ? " last" : "")}
              key={j.y}
              data-rv
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="jn-mnode" aria-hidden="true">
                <Ico d={j.icon} size={17} />
              </span>

              <div className="jn-mcard">
                <div className="jn-mtop">
                  <span className="jn-my">{j.y}</span>
                  <span className="jn-mcount">
                    {String(i + 1).padStart(2, "0")}
                    <i>/{String(JOURNEY.length).padStart(2, "0")}</i>
                  </span>
                </div>
                <h3>{j.t}</h3>
                <p>{j.d}</p>
              </div>
            </article>
          ))}

          <div className="jn-mmark end" data-rv>
            <span className="jn-mmark-peak" aria-hidden="true">
              <Ico d={I.peak} size={16} />
            </span>
            <span className="jn-mmark-t gold">The mission continues</span>
          </div>
        </div>

        <figure className="jn-quote" data-rv>
          <span className="jn-qm">
            <Ico d={I.quote} size={22} />
          </span>
          <blockquote>
            “The markets reward patience, discipline and continuous learning. My
            journey is proof that anyone can transform their future with the
            right mindset.”
          </blockquote>
        </figure>
      </section>

      {/* ═══════════ ACHIEVEMENTS ═══════════ */}
      <section className="ach">
        <div className="wrap">
          <header className="head" data-rv>
            <span className="tag">Achievements</span>
            <h2>
              Experience, education <em>and community</em>
            </h2>
            <p>
              A journey combining entrepreneurship, market experience, business
              leadership and public speaking.
            </p>
          </header>

          <div className="ach-grid">
            {ACHIEVEMENTS.map((a, i) => (
              <article
                className="ach-c"
                key={a.t}
                data-rv
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <span className="ach-i">
                  <Ico d={a.icon} size={21} />
                </span>
                <b>{a.v}</b>
                <h3>{a.t}</h3>
                <p>{a.d}</p>
              </article>
            ))}
          </div>

          <figure className="ach-quote" data-rv>
            <span className="ach-qm">
              <Ico d={I.quote} size={18} />
            </span>
            <blockquote>
              The most meaningful recognition comes from the people whose lives
              improve through your knowledge.
            </blockquote>
            <figcaption>{FOUNDER_NAME} · Founder</figcaption>
          </figure>
        </div>
      </section>

      {/* ═══════════ AWARDS ═══════════ */}
      <section className="aw2" onMouseEnter={() => setAwPaused(true)}>
        <span className="aw2-glow" aria-hidden="true" />

        <div className="aw2-head">
          <span className="aw2-kick">
            <Ico d={I.trophy} size={13} />
            Recognition
          </span>
          <h2>
            Awards &amp; <em>honours</em>
          </h2>
        </div>

        <div className="aw2-main">
          <div className="aw2-media">
            {AWARDS.map(
              (a, i) =>
                !bad[`a${i}`] && (
                  <img
                    key={a.n}
                    src={a.img}
                    alt=""
                    className={"aw2-img" + (i === aw ? " on" : "")}
                    onError={() => fail(`a${i}`)}
                  />
                ),
            )}
            <span className="aw2-scrim" aria-hidden="true" />
            <span className="aw2-frame" aria-hidden="true" />

            <div className="aw2-sig">
              <span className="aw2-sig-n">{FOUNDER_NAME}</span>
              <span className="aw2-sig-r">Founder &amp; Mentor</span>
            </div>
          </div>

          <div className="aw2-copy">
            <div className="aw2-top">
              <span className="aw2-ghost" key={"g" + aw}>
                {AWARDS[aw].n}
              </span>
              <div className="aw2-meta">
                <span className="aw2-year" key={"y" + aw}>
                  {AWARDS[aw].y}
                </span>
                <span className="aw2-count">
                  <b>{AWARDS[aw].n}</b> /{" "}
                  {String(AWARDS.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            <div className="aw2-stage">
              {AWARDS.map((a, i) => (
                <div
                  key={a.n}
                  className={"aw2-slide" + (i === aw ? " on" : "")}
                >
                  <h3>
                    {a.t1}
                    <br />
                    {a.t2} <em>{a.t3}</em>
                  </h3>
                  {a.org && (
                    <span className="aw2-org">
                      <i aria-hidden="true" />
                      {a.org}
                    </span>
                  )}
                  <p>{a.body}</p>
                  <blockquote>
                    <Ico d={I.quote} size={16} />
                    <span>“{a.quote}”</span>
                  </blockquote>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button
          className="aw2-arrow prev"
          onClick={() => awGo(aw - 1)}
          aria-label="Previous award"
        >
          <Ico d={I.left} size={18} />
        </button>
        <button
          className="aw2-arrow next"
          onClick={() => awGo(aw + 1)}
          aria-label="Next award"
        >
          <Ico d={I.right} size={18} />
        </button>

        <div className="aw2-strip">
          {AWARDS.map((a, i) => (
            <button
              key={a.n}
              className={"aw2-card" + (i === aw ? " on" : "")}
              onClick={() => awGo(i)}
              aria-label={`Award ${a.n}`}
            >
              <span className="aw2-card-img">
                {!bad[`a${i}`] && (
                  <img src={a.img} alt="" onError={() => fail(`a${i}`)} />
                )}
              </span>
              <span className="aw2-card-txt">
                <span className="aw2-card-n">{a.y}</span>
                <span className="aw2-card-t">
                  {a.t1} {a.t2}
                </span>
                <span className="aw2-card-d">{a.short}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ═══════════ CORE VALUES ═══════════ */}
      <section className="val">
        <span className="val-glow" aria-hidden="true" />
        <div className="wrap">
          <header className="head center-d" data-rv>
            <span className="tag">Our core values</span>
            <h2>
              Knowledge before capital.
              <br />
              <em>Discipline before profit.</em>
            </h2>
          </header>

          <div className="val-grid">
            {VALUES.map((v, i) => (
              <article
                className="val-c"
                key={v.t}
                data-rv
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <span className="val-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="val-i">
                  <Ico d={v.icon} size={20} />
                </span>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </article>
            ))}
          </div>

          <div className="val-mv">
            <div className="val-mv-c" data-rv>
              <span className="val-mv-l">Our mission</span>
              <p>
                To create informed, disciplined and responsible market
                participants by delivering practical trading education in a
                simple and understandable format — moving students away from
                gambling-based decisions, random tips, unrealistic expectations
                and emotionally driven trading.
              </p>
            </div>
            <div
              className="val-mv-c"
              data-rv
              style={{ transitionDelay: "90ms" }}
            >
              <span className="val-mv-l">Our vision</span>
              <p>
                To build a trusted global learning community where individuals
                can access practical market education, professional mentorship,
                modern trading resources and long-term support — empowering
                traders to make their own informed financial decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ WHY CHOOSE US ═══════════ */}
      <section className="wc">
        <span className="wc-glow" aria-hidden="true" />
        <div className="wrap">
          <header className="head center-d" data-rv>
            <span className="tag">Why choose us</span>
            <h2>
              Eight reasons students <em>stay</em>
            </h2>
            <p>
              Practical education, taught in plain language, with risk placed
              ahead of opportunity.
            </p>
          </header>

          <div className="wc-grid">
            {WHY_CHOOSE.map((w, i) => (
              <article
                className="wc-c"
                key={w.t}
                data-rv
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <span className="wc-i">
                  <Ico d={w.icon} size={20} />
                </span>
                <div className="wc-t">
                  <h3>{w.t}</h3>
                  <p>{w.d}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="wc-foot" data-rv>
            <span className="wc-foot-t">
              <Ico d={I.spark} size={15} />
              His approach focuses on understanding risk first and opportunity
              second.
            </span>
            <Link to="/free-learning" className="btn gold">
              Start learning free <Ico d={I.arrow} size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════ PROGRAMS ═══════════ */}
      <section className="sec light">
        <div className="wrap">
          <header className="head" data-rv>
            <span className="tag">Programs and services</span>
            <h2>
              Everything you need, <em>in one place</em>
            </h2>
            <p>
              Structured tracks that build on each other. Most people start
              free.
            </p>
          </header>
          <div className="cards c4">
            {OFFERINGS.map((o, i) => (
              <article
                className="card"
                key={o.t}
                data-rv
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <span className="c-i">
                  <Ico d={o.icon} />
                </span>
                <h3>{o.t}</h3>
                <p>{o.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section className="ts">
        <span className="ts-glow" aria-hidden="true" />

        <div className="ts-head" data-rv>
          <span className="ts-kick">Testimonials</span>
          <h2>
            What students <em>actually say</em>
          </h2>
          <p>Unedited feedback from people who finished the programme.</p>

          <div className="ts-score">
            <span className="ts-score-n">4.9</span>
            <span className="ts-score-b">
              <span className="ts-stars lg" aria-label="4.9 out of 5">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Ico key={k} d={I.star} size={14} fill="currentColor" />
                ))}
              </span>
              {/* TODO: real numbers */}
              <span className="ts-score-t">from 1,240+ verified reviews</span>
            </span>
          </div>
        </div>

        <div className="ts-rows">
          <TsRow items={TESTIMONIALS} dur="110s" />
        </div>

        <div className="ts-foot" data-rv>
          <Link to="/free-learning" className="btn gold">
            Join the next class <Ico d={I.arrow} size={15} />
          </Link>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="cta">
        <div className="wrap" data-rv>
          <h2>
            Your trading journey should <em>begin with education</em>
          </h2>
          <p>
            Build your foundation, understand market risk, strengthen your
            psychology, and learn to trade with a structured approach.
          </p>
          <div className="acts center">
            <Link to="/free-learning" className="btn gold lg">
              Join free classes <Ico d={I.arrow} size={16} />
            </Link>
            <Link to="/contact" className="btn line dark">
              Contact our team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

const CSS = `
.nk{
  --gold:#E8A93C;--gold-dim:#C98F26;--gold-lit:#FFD98A;
  --void:#08080B;--void-2:#0E0E14;--card-d:#14141C;
  --paper:#FBFAF7;--paper-2:#FFF;--ink:#14141A;
  --mute-d:#8E8A82;--mute-l:#55524C;--mute-3:#8A867F;
  --ld:rgba(255,255,255,.08);--ll:rgba(20,20,26,.1);--lg:rgba(232,169,60,.28);
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;
  --ez:cubic-bezier(.22,.7,.3,1);
  font-family:var(--fh);background:var(--void);color:#EEEBE4;
}
.nk *{font-family:inherit;}
.nk .wrap{max-width:1240px;margin:0 auto;padding:0 clamp(22px,4.5vw,56px);position:relative;z-index:2;}
.nk em{font-style:normal;color:var(--gold);}
.nk :focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:6px;}

[data-rv]{opacity:0;transform:translateY(22px);
  transition:opacity .75s var(--ez),transform .75s var(--ez);}
[data-rv].in{opacity:1;transform:none;}

/* ══ BUTTONS ══ */
.nk .btn{display:inline-flex;align-items:center;gap:9px;padding:14px 28px;border-radius:8px;
  font-size:12.5px;font-weight:700;letter-spacing:.02em;text-decoration:none;
  white-space:nowrap;border:1.5px solid transparent;
  transition:transform .3s,box-shadow .3s,color .3s,border-color .3s,background .3s;}
.nk .btn.lg{padding:16px 34px;font-size:13.5px;}
.nk .btn svg{transition:transform .3s;}
.nk .btn:hover svg{transform:translateX(4px);}
.nk .btn.gold{background:var(--gold);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.7);}
.nk .btn.gold:hover{background:#F2B84E;transform:translateY(-2px);
  box-shadow:0 16px 34px -12px rgba(232,169,60,.85);}
.nk .btn.line.dark{color:#EEEBE4;border-color:rgba(232,169,60,.55);
  background:rgba(255,255,255,.04);}
.nk .btn.line.dark:hover{border-color:var(--gold);color:var(--gold);
  background:rgba(232,169,60,.1);transform:translateY(-2px);}
.acts{display:flex;flex-wrap:wrap;gap:12px;}
.acts.center{justify-content:center;}

/* ══════════ FOUNDER — PROFILE ══════════ */
.fp{position:relative;overflow:hidden;
  background:
    radial-gradient(880px 520px at 20% 10%,rgba(232,169,60,.1),transparent 62%),
    linear-gradient(172deg,#101018,#08080B 62%);
  padding:clamp(56px,6.6vw,104px) 0 0;
  border-top:1px solid var(--ld);}
.fp::before{content:'';position:absolute;inset:0;pointer-events:none;opacity:.5;
  background-image:
    linear-gradient(rgba(232,169,60,.04) 1px,transparent 1px),
    linear-gradient(90deg,rgba(232,169,60,.04) 1px,transparent 1px);
  background-size:78px 78px;
  -webkit-mask-image:radial-gradient(ellipse 74% 68% at 34% 40%,#000,transparent);
          mask-image:radial-gradient(ellipse 74% 68% at 34% 40%,#000,transparent);}
.fp-glow{position:absolute;top:-14%;left:-10%;width:620px;height:620px;
  border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,rgba(232,169,60,.15),transparent 68%);filter:blur(76px);}

.fp-in{position:relative;z-index:2;max-width:1240px;margin:0 auto;
  padding:0 clamp(22px,4.5vw,56px);
  display:grid;grid-template-columns:.82fr 1.18fr;
  gap:clamp(32px,4.6vw,72px);align-items:center;}

.fp-media{position:relative;}
.fp-frame{position:relative;z-index:2;width:100%;aspect-ratio:4/5;
  border-radius:22px;overflow:hidden;
  background:radial-gradient(70% 80% at 50% 24%,rgba(232,169,60,.14),transparent 70%),#14141C;
  border:1px solid rgba(232,169,60,.26);
  box-shadow:0 46px 100px -38px rgba(0,0,0,.96),inset 0 1px 0 rgba(255,255,255,.05);}
.fp-frame img{width:100%;height:100%;object-fit:cover;object-position:center 18%;
  display:block;transition:transform 1.2s var(--ez);}
.fp-media:hover .fp-frame img{transform:scale(1.03);}
.fp-vig{position:absolute;inset:0;pointer-events:none;
  background:
    linear-gradient(180deg,rgba(8,8,11,.3),transparent 34%,transparent 56%,rgba(8,8,11,.76)),
    radial-gradient(120% 90% at 50% 0%,transparent 52%,rgba(8,8,11,.48));}
.fp-ring{position:absolute;z-index:1;inset:-18px -22px 22px 18px;
  border-radius:26px;pointer-events:none;border:1px solid rgba(232,169,60,.24);}

.fp-badge{position:absolute;z-index:4;
  display:flex;flex-direction:column;gap:3px;
  padding:13px 18px;border-radius:15px;
  background:rgba(12,11,15,.82);border:1px solid rgba(232,169,60,.4);
  backdrop-filter:blur(14px);
  box-shadow:0 20px 44px -20px rgba(0,0,0,.95),0 0 30px -14px rgba(232,169,60,.7);
  animation:fpFloat 7s ease-in-out infinite;}
.fp-badge b{font-size:21px;font-weight:800;letter-spacing:-.03em;line-height:1;
  color:var(--gold);font-variant-numeric:tabular-nums;}
.fp-badge i{font-style:normal;font-size:9.5px;font-weight:600;line-height:1.4;
  letter-spacing:.05em;color:#9C988F;}
.fp-badge.b1{top:9%;right:-6%;}
.fp-badge.b2{bottom:11%;left:-8%;animation-delay:1.4s;animation-direction:reverse;}
@keyframes fpFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}

.fp-kick{display:inline-flex;align-items:center;gap:10px;
  padding:7px 17px 7px 13px;border-radius:100px;
  background:rgba(232,169,60,.1);border:1px solid rgba(232,169,60,.26);
  font-size:10.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold);margin-bottom:18px;}
.fp-kick::before{content:'';width:6px;height:6px;border-radius:50%;flex-shrink:0;
  background:var(--gold);
  box-shadow:0 0 0 0 rgba(232,169,60,.7);animation:fdPulse 2.4s ease-out infinite;}
@keyframes fdPulse{70%{box-shadow:0 0 0 7px rgba(232,169,60,0)}
  100%{box-shadow:0 0 0 0 rgba(232,169,60,0)}}

.fp-txt h2{margin:0 0 14px;font-size:clamp(1.9rem,3.8vw,2.9rem);font-weight:800;
  line-height:1.06;letter-spacing:-.035em;text-transform:uppercase;color:#FFF;}

.fp-roles{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:clamp(20px,2.4vw,28px);}
.fp-role{position:relative;padding-right:16px;
  font-size:11.5px;font-weight:700;letter-spacing:.06em;color:var(--gold-lit);}
.fp-role::after{content:'';position:absolute;right:5px;top:50%;
  width:3px;height:3px;border-radius:50%;background:rgba(232,169,60,.5);
  transform:translateY(-50%);}
.fp-role:last-child{padding-right:0;}
.fp-role:last-child::after{display:none;}

.fp-lead{margin:0 0 16px;font-size:clamp(14.5px,1.2vw,16px);line-height:1.82;color:#DAD5CC;}
.fp-txt>p{margin:0 0 16px;font-size:13.5px;line-height:1.86;color:#96928B;max-width:62ch;}

.fp-quote{position:relative;margin:clamp(20px,2.4vw,28px) 0;
  padding:20px 24px 20px 26px;border-radius:0 14px 14px 0;
  border-left:2px solid var(--gold);
  background:linear-gradient(90deg,rgba(232,169,60,.09),rgba(232,169,60,.01));}
.fp-qm{position:absolute;top:16px;left:-13px;
  display:grid;place-items:center;width:26px;height:26px;border-radius:50%;
  background:#0D0C11;border:1px solid rgba(232,169,60,.4);color:var(--gold);}
.fp-quote blockquote{margin:0;padding-left:10px;
  font-size:13.5px;font-style:italic;line-height:1.76;color:#DCD7CE;}

.fp-tags{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:clamp(22px,2.6vw,30px);}
.fp-tag{padding:7px 14px;border-radius:8px;
  background:rgba(255,255,255,.035);border:1px solid var(--ld);
  font-size:10.5px;font-weight:600;letter-spacing:.02em;color:#9C988F;
  transition:border-color .28s,color .28s,background .28s,transform .28s;}
.fp-tag:hover{border-color:rgba(232,169,60,.45);color:var(--gold-lit);
  background:rgba(232,169,60,.07);transform:translateY(-2px);}

.fp-acts{display:flex;gap:11px;flex-wrap:wrap;}

.fp-stats{position:relative;z-index:2;
  display:grid;grid-template-columns:repeat(4,1fr);
  max-width:1240px;margin:clamp(44px,5vw,76px) auto 0;
  padding:0 clamp(22px,4.5vw,56px);}
.fp-stat{display:flex;flex-direction:column;gap:6px;
  padding:clamp(22px,2.6vw,30px) clamp(14px,1.8vw,26px);
  border-left:1px solid var(--ld);border-top:1px solid var(--ld);
  transition:background .34s;}
.fp-stat:last-child{border-right:1px solid var(--ld);}
.fp-stat:hover{background:rgba(232,169,60,.045);}
.fp-stat b{font-size:clamp(1.7rem,3vw,2.4rem);font-weight:800;line-height:1;
  letter-spacing:-.04em;color:var(--gold);font-variant-numeric:tabular-nums;
  text-shadow:0 2px 22px rgba(232,169,60,.45);}
.fp-stat strong{font-size:12.5px;font-weight:700;letter-spacing:-.01em;color:#FFF;}
.fp-stat span{font-size:11px;line-height:1.5;color:#6E6B65;}

/* ══════════ FOUNDER — OUR STORY ══════════ */
.fd{position:relative;overflow:hidden;
  background:
    radial-gradient(900px 500px at 78% 12%,rgba(232,169,60,.09),transparent 62%),
    linear-gradient(168deg,#0B0A0E,#08080B 64%);
  color:#EEEBE4;padding:clamp(54px,6.4vw,100px) 0;
  border-block:1px solid var(--ld);}
.fd-glow{position:absolute;top:-16%;right:-12%;width:660px;height:660px;
  border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,rgba(232,169,60,.14),transparent 68%);filter:blur(70px);}
.fd-in{position:relative;z-index:2;max-width:1240px;margin:0 auto;
  padding:0 clamp(22px,4.5vw,56px);
  display:grid;grid-template-columns:.92fr 1.08fr;
  gap:clamp(34px,5vw,76px);align-items:center;}

.fd-left{position:relative;}
.fd-left::after{content:'';position:absolute;z-index:0;
  left:-14px;top:20px;right:22px;bottom:-16px;border-radius:22px;
  border:1px solid rgba(232,169,60,.22);pointer-events:none;}
.fd-frame{position:relative;z-index:1;width:100%;aspect-ratio:4/5;
  border-radius:20px;overflow:hidden;
  background:radial-gradient(70% 80% at 50% 24%,rgba(232,169,60,.12),transparent 70%),#14141C;
  border:1px solid rgba(232,169,60,.2);
  box-shadow:0 44px 96px -36px rgba(0,0,0,.95),0 0 0 1px rgba(255,255,255,.04) inset;}
.fd-img{position:absolute;inset:0;width:100%;height:100%;
  object-fit:cover;object-position:center 20%;
  opacity:0;transform:scale(1.07);
  transition:opacity .9s var(--ez),transform 1.5s var(--ez);}
.fd-img.on{opacity:1;transform:scale(1);}
.fd-frame::after{content:'';position:absolute;inset:0;z-index:2;pointer-events:none;
  background:linear-gradient(180deg,transparent 52%,rgba(8,8,11,.62));}
.fd-corner{position:absolute;width:46px;height:46px;pointer-events:none;z-index:3;}
.fd-corner.tl{top:18px;left:18px;
  border-top:2px solid var(--gold);border-left:2px solid var(--gold);
  border-top-left-radius:12px;}
.fd-corner.br{bottom:18px;right:18px;
  border-bottom:2px solid var(--gold);border-right:2px solid var(--gold);
  border-bottom-right-radius:12px;}
.fd-count{position:absolute;left:18px;bottom:18px;z-index:3;
  display:inline-flex;align-items:baseline;
  padding:9px 16px;border-radius:100px;
  background:rgba(232,169,60,.16);border:1px solid rgba(232,169,60,.42);
  backdrop-filter:blur(12px);
  color:#F7DFA8;font-size:11px;font-weight:700;letter-spacing:.06em;
  font-variant-numeric:tabular-nums;}
.fd-count b{font-size:15px;font-weight:800;color:#FFF;}
.fd-count i{font-style:normal;opacity:.45;margin:0 5px;}

.fd-thumbs{display:flex;gap:10px;margin-top:16px;}
.fd-thumb{flex:1;aspect-ratio:1;padding:0;border:0;cursor:pointer;
  border-radius:12px;overflow:hidden;background:#14141C;
  opacity:.42;filter:grayscale(1);
  transition:opacity .35s,filter .35s,transform .35s,box-shadow .35s;}
.fd-thumb img{width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;}
.fd-thumb:hover{opacity:.8;filter:grayscale(.35);transform:translateY(-2px);}
.fd-thumb.on{opacity:1;filter:none;transform:translateY(-4px);
  box-shadow:0 0 0 2px var(--gold),0 12px 26px -10px rgba(232,169,60,.7);}

.fd-kick{display:inline-block;padding:7px 16px;border-radius:100px;
  background:rgba(232,169,60,.1);border:1px solid rgba(232,169,60,.26);
  font-size:10.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold);margin-bottom:20px;}

.fd h2{margin:0 0 clamp(24px,3vw,34px);
  font-size:clamp(1.5rem,2.9vw,2.2rem);font-weight:800;
  line-height:1.18;letter-spacing:-.028em;color:#FFF;}

.fd-stage{position:relative;min-height:196px;
  padding:24px 26px;border-radius:16px;
  background:rgba(255,255,255,.028);
  border:1px solid rgba(255,255,255,.07);backdrop-filter:blur(6px);}
.fd-slide{position:absolute;inset:24px 26px;
  opacity:0;transform:translateY(14px);pointer-events:none;
  transition:opacity .5s var(--ez),transform .5s var(--ez);}
.fd-slide.on{opacity:1;transform:none;pointer-events:auto;}
.fd-slide h3{margin:0 0 12px;font-size:clamp(16.5px,1.6vw,20px);
  font-weight:700;line-height:1.4;letter-spacing:-.015em;color:#FFF;}
.fd-slide h3 span{color:var(--gold);}
.fd-slide p{margin:0;font-size:14.5px;line-height:1.78;color:#A5A099;max-width:50ch;}

.fd-bar{height:3px;border-radius:3px;background:rgba(255,255,255,.08);
  margin-top:14px;overflow:hidden;}
.fd-bar i{display:block;height:100%;border-radius:3px;
  background:linear-gradient(90deg,var(--gold-dim),var(--gold));
  box-shadow:0 0 10px rgba(232,169,60,.6);
  transform-origin:left;animation:fdFill 6s linear forwards;}
.fd-bar i.hold{animation:none;transform:scaleX(1);}
@keyframes fdFill{from{transform:scaleX(0)}to{transform:scaleX(1)}}

.fd-nav{display:flex;align-items:center;gap:10px;margin-top:22px;}
.fd-arrow{display:grid;place-items:center;width:44px;height:44px;
  border-radius:14px;cursor:pointer;
  background:rgba(255,255,255,.04);border:1px solid rgba(232,169,60,.28);
  color:#EEEBE4;
  transition:background .28s,color .28s,border-color .28s,transform .28s,box-shadow .28s;}
.fd-arrow:hover{background:var(--gold);color:#1A1203;border-color:var(--gold);
  transform:translateY(-2px);box-shadow:0 10px 24px -10px rgba(232,169,60,.75);}
.fd-nav-line{flex:1;height:1px;
  background:linear-gradient(90deg,rgba(232,169,60,.3),transparent);}

.fd-pillars{margin-top:clamp(26px,3.2vw,36px);padding-top:clamp(22px,2.6vw,28px);
  border-top:1px solid var(--ld);}
.fd-pillars-l{display:block;margin-bottom:14px;
  font-size:9.5px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;
  color:var(--gold-dim);}
.fd-pillar-row{display:flex;flex-wrap:wrap;gap:9px;}
.fd-pillar{display:inline-flex;align-items:center;gap:8px;
  padding:9px 15px;border-radius:9px;
  background:rgba(232,169,60,.07);border:1px solid rgba(232,169,60,.2);
  font-size:11.5px;font-weight:600;color:#C8C3BB;
  transition:border-color .28s,background .28s,color .28s,transform .28s;}
.fd-pillar svg{color:var(--gold);flex-shrink:0;}
.fd-pillar:hover{border-color:rgba(232,169,60,.5);background:rgba(232,169,60,.12);
  color:#FFF;transform:translateY(-2px);}

/* ══════════ MY JOURNEY ══════════ */
.jn{position:relative;overflow:hidden;
  --mount-w:46%;--mount-h:82%;--mount-r:0px;--mount-px:66%;
  background:linear-gradient(180deg,#08080B,#0A090C 45%,#08080B);
  padding:clamp(54px,5.5vw,84px) clamp(20px,3.4vw,48px) clamp(44px,4.6vw,68px);
  border-block:1px solid var(--ld);}
.jn-glow{position:absolute;right:6%;top:12%;width:460px;height:460px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.12),transparent 66%);filter:blur(70px);}

.jn-head{position:relative;z-index:5;text-align:center;
  max-width:660px;margin:0 auto clamp(24px,2.8vw,38px);}
.jn-kick{display:inline-block;margin-bottom:12px;
  font-size:10.5px;font-weight:700;letter-spacing:.26em;text-transform:uppercase;
  color:var(--gold);}
.jn-head h2{margin:0 0 14px;font-size:clamp(1.5rem,3vw,2.3rem);
  font-weight:700;line-height:1.2;letter-spacing:-.02em;color:#FFF;}
.jn-head p{margin:0;font-size:13.5px;line-height:1.72;color:#9A968F;}

.jn-scene{position:relative;z-index:2;max-width:1320px;margin:0 auto;}

.jn-mount{position:absolute;z-index:1;pointer-events:none;bottom:0;
  right:calc(50% - 50vw + var(--mount-r));
  width:calc(var(--mount-w) + 50vw - 50% - var(--mount-r));
  height:var(--mount-h);
  background-image:url('/journey-mountain.webp');
  background-size:cover;background-position:var(--mount-px) bottom;
  background-repeat:no-repeat;opacity:.9;
  -webkit-mask-image:linear-gradient(94deg,transparent 0,rgba(0,0,0,.3) 14%,#000 44%);
          mask-image:linear-gradient(94deg,transparent 0,rgba(0,0,0,.3) 14%,#000 44%);}

.jn-row{position:relative;z-index:3;
  display:grid;grid-template-columns:repeat(6,1fr);gap:clamp(10px,1.4vw,22px);}
.jn-cell{min-width:0;}

.jn-text .jn-cell{min-height:118px;}
.jn-y{display:block;font-size:clamp(19px,1.8vw,25px);font-weight:700;
  color:var(--gold);line-height:1;margin-bottom:8px;font-variant-numeric:tabular-nums;}
.jn-text h3{margin:0 0 8px;font-size:clamp(12.5px,1.05vw,14.5px);
  font-weight:700;line-height:1.3;color:#FFF;letter-spacing:-.01em;
  text-shadow:0 1px 10px rgba(0,0,0,.85);}
.jn-text p{margin:0;font-size:clamp(10.5px,.86vw,12px);line-height:1.6;
  color:#95918A;padding-right:10px;text-shadow:0 1px 10px rgba(0,0,0,.9);}

.jn-band{position:relative;z-index:3;
  height:clamp(190px,19vw,250px);margin:0 0 clamp(8px,1vw,14px);overflow:visible;}
.jn-curve{position:absolute;inset:0;width:100%;height:100%;
  pointer-events:none;z-index:2;overflow:visible;}
.jn-path{stroke-dasharray:1700;stroke-dashoffset:1700;
  filter:drop-shadow(0 0 7px rgba(232,169,60,.62));
  animation:jnDraw 2.4s var(--ez) .3s forwards;}
@keyframes jnDraw{to{stroke-dashoffset:0}}

.jn-tip{position:absolute;right:-16px;bottom:84%;z-index:5;
  color:#FFE7B0;pointer-events:none;
  filter:drop-shadow(0 0 14px rgba(255,215,130,.95));
  opacity:0;animation:jnTip .55s var(--ez) 2.35s forwards;}
@keyframes jnTip{from{opacity:0;transform:translate(-14px,14px)}to{opacity:1;transform:none}}

.jn-stem{position:absolute;bottom:0;width:1px;z-index:3;
  transform:translateX(-50%);transform-origin:bottom;
  background:linear-gradient(180deg,rgba(232,169,60,.9),rgba(232,169,60,.3));}
.jn-stem[data-rv]{opacity:0;transform:translateX(-50%) scaleY(.2);}
.jn-stem[data-rv].in{opacity:1;transform:translateX(-50%) scaleY(1);}
.jn-stem::after{content:'';position:absolute;bottom:-4px;left:50%;
  transform:translateX(-50%);
  width:8px;height:8px;border-radius:50%;background:var(--gold);
  box-shadow:0 0 11px rgba(232,169,60,.95);}

.jn-node{position:absolute;z-index:4;pointer-events:none;}
.jn-node[data-rv]{opacity:0;transform:translate(-50%,50%) scale(.7);}
.jn-node[data-rv].in{opacity:1;transform:translate(-50%,50%) scale(1);}
.jn-ring{display:grid;place-items:center;width:48px;height:48px;
  border-radius:50%;flex-shrink:0;
  background:radial-gradient(circle at 50% 28%,#191510,#0A090B);
  border:1.5px solid rgba(232,169,60,.72);color:var(--gold);
  box-shadow:0 0 0 6px rgba(8,8,11,.92),0 0 24px -5px rgba(232,169,60,.7);}

.jn-shot{height:clamp(100px,10vw,132px);border-radius:12px;overflow:hidden;
  background:linear-gradient(150deg,#1A1712,#0D0C0E);
  border:1px solid rgba(232,169,60,.32);
  box-shadow:0 18px 36px -20px rgba(0,0,0,.95);
  transition:transform .35s var(--ez),border-color .35s,box-shadow .35s;}
.jn-shot img{width:100%;height:100%;object-fit:cover;display:block;}
.jn-shot.ph{background:
  radial-gradient(60% 80% at 30% 20%,rgba(232,169,60,.14),transparent 70%),
  linear-gradient(150deg,#1A1712,#0C0B0D);}
.jn-shot:hover{transform:translateY(-4px);border-color:rgba(232,169,60,.7);
  box-shadow:0 22px 42px -20px rgba(232,169,60,.42);}

.jn-mob{display:none;}

.jn-quote{position:relative;z-index:5;margin:clamp(30px,3.4vw,46px) auto 0;
  max-width:700px;padding:26px 30px;border-radius:14px;
  background:rgba(255,255,255,.032);border:1px solid rgba(232,169,60,.22);
  backdrop-filter:blur(8px);text-align:center;}
.jn-qm{position:absolute;top:-12px;left:50%;transform:translateX(-50%);
  display:grid;place-items:center;width:44px;height:24px;
  background:#09090B;color:var(--gold);}
.jn-quote blockquote{margin:0;font-size:13.5px;line-height:1.85;color:#B2ADA6;
  text-wrap:balance;}

/* ══════════ ACHIEVEMENTS ══════════ */
.ach{position:relative;overflow:hidden;
  padding:clamp(56px,6.6vw,100px) 0;
  background:linear-gradient(180deg,#0B0A0E,#08080B);
  border-bottom:1px solid var(--ld);}
.ach-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(12px,1.5vw,20px);}
.ach-c{position:relative;overflow:hidden;padding:clamp(22px,2.4vw,30px);
  border-radius:16px;
  background:linear-gradient(158deg,rgba(21,20,26,.92),rgba(12,11,15,.95));
  border:1px solid var(--ld);
  transition:transform .38s var(--ez),border-color .38s,box-shadow .38s;}
.ach-c::after{content:'';position:absolute;left:0;top:0;height:2px;width:100%;
  background:linear-gradient(90deg,var(--gold-dim),var(--gold-lit));
  transform:scaleX(0);transform-origin:left;transition:transform .5s var(--ez);}
.ach-c:hover{transform:translateY(-6px);border-color:rgba(232,169,60,.45);
  box-shadow:0 26px 52px -26px rgba(232,169,60,.5);}
.ach-c:hover::after{transform:scaleX(1);}
.ach-i{display:grid;place-items:center;width:44px;height:44px;margin-bottom:16px;
  border-radius:13px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.2);color:var(--gold);
  transition:background .34s,color .34s,transform .34s;}
.ach-c:hover .ach-i{background:var(--gold);color:#1A1203;transform:rotate(-6deg) scale(1.05);}
.ach-c b{display:block;margin-bottom:8px;font-size:clamp(1.6rem,2.8vw,2.2rem);
  font-weight:800;line-height:1;letter-spacing:-.04em;color:var(--gold);
  font-variant-numeric:tabular-nums;text-shadow:0 2px 20px rgba(232,169,60,.4);}
.ach-c h3{margin:0 0 9px;font-size:14px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.ach-c p{margin:0;font-size:12px;line-height:1.72;color:var(--mute-d);}

.ach-quote{position:relative;max-width:760px;
  margin:clamp(30px,3.6vw,48px) auto 0;padding:clamp(26px,3vw,36px);
  border-radius:16px;text-align:center;
  background:linear-gradient(120deg,rgba(36,29,15,.6),rgba(13,12,16,.86));
  border:1px solid var(--lg);}
.ach-qm{position:absolute;top:-15px;left:50%;transform:translateX(-50%);
  display:grid;place-items:center;width:32px;height:32px;border-radius:50%;
  background:#0A090D;border:1px solid rgba(232,169,60,.4);color:var(--gold);}
.ach-quote blockquote{margin:0 0 14px;font-size:clamp(14px,1.3vw,16.5px);
  font-style:italic;line-height:1.76;color:#DCD7CE;text-wrap:balance;}
.ach-quote figcaption{font-size:10.5px;font-weight:700;letter-spacing:.2em;
  text-transform:uppercase;color:var(--gold-dim);}

/* ══════════ AWARDS ══════════ */
.aw2{position:relative;overflow:hidden;
  display:flex;flex-direction:column;
  padding-top:clamp(48px,5vw,76px);
  background:linear-gradient(158deg,#0D0B0F,#070709 62%);
  border-block:1px solid var(--ld);}
.aw2-glow{position:absolute;right:-6%;top:-8%;width:620px;height:620px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.14),transparent 66%);filter:blur(80px);}

.aw2-head{position:relative;z-index:3;text-align:center;
  padding:0 clamp(20px,4vw,44px);margin-bottom:clamp(28px,3.4vw,46px);}
.aw2-kick{display:inline-flex;align-items:center;gap:8px;
  padding:7px 17px;border-radius:100px;
  background:rgba(232,169,60,.11);border:1px solid var(--lg);
  font-size:10px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;
  color:var(--gold);margin-bottom:14px;}
.aw2-head h2{margin:0;font-size:clamp(1.6rem,3.2vw,2.4rem);font-weight:800;
  letter-spacing:-.025em;line-height:1.14;color:#FFF;}

.aw2-main{position:relative;z-index:2;
  display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,3vw,48px);
  max-width:1340px;margin:0 auto;width:100%;padding:0 clamp(20px,4vw,52px);}

.aw2-media{position:relative;overflow:hidden;border-radius:20px;
  background:radial-gradient(70% 80% at 50% 30%,rgba(232,169,60,.12),transparent 70%),#0C0B0F;
  min-height:clamp(360px,46vh,520px);
  box-shadow:0 40px 90px -44px rgba(0,0,0,.95);}
.aw2-img{position:absolute;inset:0;width:100%;height:100%;
  object-fit:cover;object-position:center 25%;
  opacity:0;transform:scale(1.08);
  transition:opacity 1s var(--ez),transform 1.8s var(--ez);}
.aw2-img.on{opacity:1;transform:scale(1);}
.aw2-scrim{position:absolute;inset:0;z-index:2;pointer-events:none;
  background:linear-gradient(180deg,rgba(7,7,9,.5),transparent 30%,transparent 52%,rgba(7,7,9,.92));}
.aw2-frame{position:absolute;inset:14px;z-index:3;pointer-events:none;
  border-radius:12px;border:1px solid rgba(232,169,60,.24);}

.aw2-sig{position:absolute;left:clamp(24px,3vw,36px);bottom:clamp(24px,3vw,36px);z-index:4;}
.aw2-sig-n{display:block;font-family:'Segoe Script','Brush Script MT',cursive;
  font-size:clamp(26px,3.2vw,40px);line-height:1;color:var(--gold-lit);
  filter:drop-shadow(0 2px 12px rgba(232,169,60,.4));}
.aw2-sig-r{display:block;margin-top:8px;font-size:9px;font-weight:700;
  letter-spacing:.28em;text-transform:uppercase;color:rgba(237,233,226,.6);}

.aw2-copy{position:relative;display:flex;flex-direction:column;justify-content:center;
  padding:clamp(6px,1.4vw,20px) 0;}
.aw2-top{position:relative;display:flex;align-items:flex-start;
  justify-content:space-between;gap:16px;margin-bottom:clamp(6px,1.2vw,16px);}
.aw2-ghost{font-size:clamp(58px,7.6vw,110px);font-weight:800;line-height:.78;
  letter-spacing:-.05em;color:rgba(255,255,255,.055);
  font-variant-numeric:tabular-nums;animation:awGhost .7s var(--ez);}
@keyframes awGhost{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.aw2-meta{display:flex;flex-direction:column;align-items:flex-end;gap:9px;padding-top:8px;}
.aw2-year{padding:5px 14px;border-radius:100px;
  background:rgba(232,169,60,.12);border:1px solid var(--lg);
  font-size:11px;font-weight:800;letter-spacing:.1em;color:var(--gold-lit);
  font-variant-numeric:tabular-nums;animation:awGhost .6s var(--ez);}
.aw2-count{font-size:11.5px;font-weight:600;letter-spacing:.1em;
  color:rgba(237,233,226,.4);font-variant-numeric:tabular-nums;}
.aw2-count b{font-size:13px;font-weight:800;color:var(--gold);}

.aw2-stage{position:relative;min-height:clamp(280px,28vw,330px);}
.aw2-slide{position:absolute;inset:0;
  opacity:0;transform:translateY(20px);pointer-events:none;
  transition:opacity .6s var(--ez),transform .6s var(--ez);}
.aw2-slide.on{opacity:1;transform:none;pointer-events:auto;}
.aw2-slide h3{margin:0 0 14px;font-size:clamp(1.35rem,2.7vw,2.2rem);font-weight:800;
  line-height:1.12;letter-spacing:-.02em;text-transform:uppercase;color:#FFF;}
.aw2-slide h3 em{font-style:normal;color:var(--gold);}
.aw2-org{display:inline-flex;align-items:flex-start;gap:9px;margin-bottom:18px;
  font-size:10px;font-weight:700;letter-spacing:.14em;line-height:1.6;
  text-transform:uppercase;color:var(--gold-dim);max-width:44ch;}
.aw2-org i{width:22px;height:1px;background:var(--gold-dim);flex-shrink:0;margin-top:7px;}
.aw2-slide>p{margin:0 0 20px;font-size:clamp(13px,1.05vw,14.5px);
  line-height:1.82;color:#9C988F;max-width:46ch;}
.aw2-slide blockquote{margin:0;display:flex;gap:12px;align-items:flex-start;
  padding:16px 20px;border-radius:0 12px 12px 0;border-left:2px solid var(--gold);
  background:linear-gradient(90deg,rgba(232,169,60,.09),rgba(232,169,60,.01));
  max-width:48ch;}
.aw2-slide blockquote svg{flex-shrink:0;color:var(--gold);opacity:.7;margin-top:2px;}
.aw2-slide blockquote span{font-size:13.5px;font-style:italic;line-height:1.62;color:#DCD7CE;}

.aw2-arrow{position:absolute;top:44%;z-index:6;
  display:grid;place-items:center;width:46px;height:46px;border-radius:50%;
  cursor:pointer;color:var(--gold);
  background:rgba(10,9,12,.6);border:1px solid rgba(232,169,60,.42);
  backdrop-filter:blur(10px);
  transition:background .3s,color .3s,border-color .3s,transform .3s,box-shadow .3s;}
.aw2-arrow.prev{left:clamp(8px,1.4vw,20px);}
.aw2-arrow.next{right:clamp(8px,1.4vw,20px);}
.aw2-arrow:hover{background:var(--gold);color:#1A1203;border-color:var(--gold);
  box-shadow:0 12px 28px -10px rgba(232,169,60,.8);}
.aw2-arrow.prev:hover{transform:translateX(-3px);}
.aw2-arrow.next:hover{transform:translateX(3px);}

.aw2-strip{position:relative;z-index:5;
  display:grid;grid-template-columns:repeat(5,1fr);gap:clamp(10px,1.1vw,16px);
  max-width:1340px;margin:0 auto;width:100%;
  padding:clamp(26px,3vw,42px) clamp(20px,4vw,52px) clamp(30px,3.4vw,50px);}
.aw2-card{display:flex;flex-direction:column;overflow:hidden;
  padding:0;border-radius:14px;cursor:pointer;text-align:left;
  background:rgba(18,16,20,.7);border:1px solid rgba(255,255,255,.07);
  transition:border-color .32s,background .32s,transform .32s,box-shadow .32s;}
.aw2-card:hover{border-color:rgba(232,169,60,.45);transform:translateY(-4px);}
.aw2-card.on{border-color:var(--gold);background:rgba(232,169,60,.08);
  transform:translateY(-6px);box-shadow:0 18px 38px -18px rgba(232,169,60,.6);}
.aw2-card-img{display:block;height:clamp(74px,7vw,96px);overflow:hidden;
  background:radial-gradient(70% 80% at 50% 30%,rgba(232,169,60,.14),transparent 70%),#14121A;}
.aw2-card-img img{width:100%;height:100%;object-fit:cover;display:block;
  filter:grayscale(1) brightness(.55);transition:filter .4s,transform .5s var(--ez);}
.aw2-card:hover .aw2-card-img img{transform:scale(1.05);}
.aw2-card.on .aw2-card-img img{filter:none;}
.aw2-card-txt{display:flex;flex-direction:column;padding:13px 14px 15px;}
.aw2-card-n{font-size:10.5px;font-weight:800;letter-spacing:.14em;
  color:var(--gold);margin-bottom:7px;font-variant-numeric:tabular-nums;}
.aw2-card-t{font-size:10.5px;font-weight:700;line-height:1.36;
  letter-spacing:.02em;text-transform:uppercase;color:#FFF;margin-bottom:6px;}
.aw2-card-d{font-size:9.5px;line-height:1.4;color:#807C75;}

/* ══════════ CORE VALUES ══════════ */
.val{position:relative;overflow:hidden;padding:clamp(56px,6.6vw,100px) 0;
  background:var(--void-2);border-bottom:1px solid var(--ld);}
.val-glow{position:absolute;left:-8%;top:6%;width:520px;height:520px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.1),transparent 66%);filter:blur(76px);}
.head.center-d{max-width:660px;margin:0 auto clamp(34px,4vw,50px);text-align:center;}
.head.center-d h2{color:#FFF;}
.head.center-d p{color:var(--mute-d);}

.val-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(12px,1.5vw,18px);}
.val-c{position:relative;overflow:hidden;padding:clamp(22px,2.4vw,28px);
  border-radius:15px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);
  transition:border-color .34s,background .34s,transform .34s var(--ez);}
.val-c:hover{border-color:rgba(232,169,60,.42);background:rgba(232,169,60,.05);
  transform:translateY(-4px);}
.val-n{position:absolute;top:16px;right:20px;
  font-size:34px;font-weight:800;line-height:1;letter-spacing:-.05em;
  color:rgba(255,255,255,.045);font-variant-numeric:tabular-nums;
  transition:color .34s;}
.val-c:hover .val-n{color:rgba(232,169,60,.12);}
.val-i{position:relative;display:grid;place-items:center;
  width:44px;height:44px;margin-bottom:16px;
  border-radius:12px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.2);color:var(--gold);
  transition:background .34s,color .34s,transform .34s;}
.val-c:hover .val-i{background:var(--gold);color:#1A1203;transform:rotate(-6deg) scale(1.05);}
.val-c h3{position:relative;margin:0 0 9px;font-size:15px;font-weight:700;
  letter-spacing:-.02em;color:#FFF;}
.val-c p{position:relative;margin:0;font-size:12.5px;line-height:1.75;color:var(--mute-d);}

.val-mv{display:grid;grid-template-columns:1fr 1fr;gap:clamp(14px,1.8vw,22px);
  margin-top:clamp(18px,2.2vw,26px);}
.val-mv-c{padding:clamp(24px,2.6vw,32px);border-radius:16px;
  background:linear-gradient(120deg,rgba(36,29,15,.55),rgba(13,12,16,.86));
  border:1px solid var(--lg);}
.val-mv-l{display:block;margin-bottom:12px;
  font-size:10px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;
  color:var(--gold);}
.val-mv-c p{margin:0;font-size:13.5px;line-height:1.86;color:#B4B0A8;}

/* ══════════ WHY CHOOSE US ══════════ */
.wc{position:relative;overflow:hidden;padding:clamp(56px,6.6vw,100px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);
  border-bottom:1px solid var(--ld);}
.wc-glow{position:absolute;right:-8%;top:10%;width:560px;height:560px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.11),transparent 66%);filter:blur(78px);}

.wc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(12px,1.4vw,18px);}
.wc-c{display:flex;flex-direction:column;gap:14px;
  padding:clamp(20px,2.2vw,26px);border-radius:15px;
  background:linear-gradient(158deg,rgba(21,20,26,.9),rgba(12,11,15,.94));
  border:1px solid var(--ld);
  transition:transform .36s var(--ez),border-color .36s,box-shadow .36s;}
.wc-c:hover{transform:translateY(-5px);border-color:rgba(232,169,60,.42);
  box-shadow:0 22px 46px -24px rgba(232,169,60,.45);}
.wc-i{display:grid;place-items:center;width:44px;height:44px;flex-shrink:0;
  border-radius:12px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.2);color:var(--gold);
  transition:background .34s,color .34s,transform .34s;}
.wc-c:hover .wc-i{background:var(--gold);color:#1A1203;transform:rotate(-6deg) scale(1.05);}
.wc-t{min-width:0;}
.wc-t h3{margin:0 0 8px;font-size:14px;font-weight:700;
  letter-spacing:-.02em;line-height:1.34;color:#FFF;}
.wc-t p{margin:0;font-size:12px;line-height:1.74;color:var(--mute-d);}

.wc-foot{display:flex;align-items:center;justify-content:space-between;
  gap:clamp(18px,2.6vw,36px);flex-wrap:wrap;
  margin-top:clamp(20px,2.4vw,30px);padding:clamp(20px,2.4vw,28px);
  border-radius:16px;
  background:linear-gradient(120deg,rgba(36,29,15,.6),rgba(13,12,16,.88));
  border:1px solid var(--lg);}
.wc-foot-t{display:inline-flex;align-items:center;gap:12px;flex:1;min-width:260px;
  font-size:clamp(13.5px,1.2vw,15.5px);font-weight:600;
  letter-spacing:-.015em;line-height:1.6;color:#DCD7CE;}
.wc-foot-t svg{flex-shrink:0;color:var(--gold);}

/* ══════════ TESTIMONIALS ══════════ */
.ts{position:relative;overflow:hidden;
  background:
    radial-gradient(820px 460px at 50% -8%,rgba(232,169,60,.11),transparent 66%),
    linear-gradient(180deg,#0B0A0D,#08080B 58%);
  padding:clamp(60px,7vw,108px) 0 clamp(52px,6vw,88px);
  border-block:1px solid var(--ld);}
.ts::before{content:'';position:absolute;inset:0;pointer-events:none;opacity:.45;
  background-image:
    linear-gradient(rgba(232,169,60,.04) 1px,transparent 1px),
    linear-gradient(90deg,rgba(232,169,60,.04) 1px,transparent 1px);
  background-size:82px 82px;
  -webkit-mask-image:radial-gradient(ellipse 74% 62% at 50% 26%,#000,transparent);
          mask-image:radial-gradient(ellipse 74% 62% at 50% 26%,#000,transparent);}
.ts-glow{position:absolute;left:50%;top:-14%;transform:translateX(-50%);
  width:720px;height:520px;border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.14),transparent 66%);filter:blur(80px);}

.ts-head{position:relative;z-index:3;text-align:center;
  max-width:660px;margin:0 auto clamp(34px,4vw,54px);
  padding:0 clamp(22px,4.5vw,56px);}
.ts-kick{display:inline-block;padding:6px 16px;border-radius:100px;
  background:rgba(232,169,60,.12);border:1px solid var(--lg);
  font-size:10.5px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;
  color:var(--gold);margin-bottom:16px;}
.ts-head h2{margin:0 0 14px;font-size:clamp(1.65rem,3.2vw,2.4rem);
  font-weight:800;letter-spacing:-.025em;line-height:1.16;color:#FFF;}
.ts-head>p{margin:0;font-size:14.5px;line-height:1.72;color:var(--mute-d);}

.ts-score{display:inline-flex;align-items:center;gap:16px;
  margin-top:clamp(20px,2.4vw,28px);padding:14px 26px 14px 22px;border-radius:100px;
  background:rgba(255,255,255,.035);border:1px solid rgba(232,169,60,.26);
  backdrop-filter:blur(10px);}
.ts-score-n{font-size:34px;font-weight:800;line-height:1;color:var(--gold);
  letter-spacing:-.03em;font-variant-numeric:tabular-nums;
  text-shadow:0 2px 18px rgba(232,169,60,.5);}
.ts-score-b{display:flex;flex-direction:column;align-items:flex-start;gap:5px;}
.ts-score-t{font-size:10.5px;font-weight:600;letter-spacing:.08em;
  color:rgba(237,233,226,.5);}

.ts-stars{display:flex;gap:3px;color:var(--gold);}
.ts-stars.lg{gap:4px;filter:drop-shadow(0 1px 6px rgba(232,169,60,.55));}

.ts-rows{position:relative;z-index:2;
  display:flex;flex-direction:column;gap:clamp(14px,1.5vw,20px);}
.ts-row{position:relative;overflow:hidden;padding:6px 0;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);
          mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);}
.ts-track{display:flex;gap:clamp(14px,1.4vw,20px);width:max-content;
  animation:tsRoll var(--dur,110s) linear infinite;will-change:transform;}
.ts-row.rev .ts-track{animation-direction:reverse;}
.ts-row:hover .ts-track{animation-play-state:paused;}
@keyframes tsRoll{from{transform:translateX(0)}to{transform:translateX(-50%)}}

.ts-card{position:relative;flex-shrink:0;overflow:hidden;
  width:clamp(272px,24vw,338px);padding:26px 26px 22px;border-radius:16px;
  background:linear-gradient(158deg,rgba(27,23,19,.88),rgba(12,11,14,.94));
  border:1px solid rgba(255,255,255,.07);
  transition:border-color .38s var(--ez),transform .38s var(--ez),box-shadow .38s var(--ez);}
.ts-card::after{content:'';position:absolute;left:0;top:0;height:2px;width:100%;
  background:linear-gradient(90deg,var(--gold-dim),var(--gold-lit));
  transform:scaleX(0);transform-origin:left;transition:transform .5s var(--ez);}
.ts-card:hover{border-color:rgba(232,169,60,.5);transform:translateY(-6px);
  box-shadow:0 24px 50px -24px rgba(232,169,60,.42);}
.ts-card:hover::after{transform:scaleX(1);}

.ts-mark{position:absolute;top:-14px;right:14px;pointer-events:none;
  font-size:96px;font-weight:800;line-height:1;
  color:rgba(232,169,60,.08);transition:color .38s;}
.ts-card:hover .ts-mark{color:rgba(232,169,60,.16);}

.ts-card .ts-stars{margin-bottom:15px;}
.ts-q{position:relative;margin:0 0 20px;font-size:13.5px;line-height:1.78;color:#C3BEB6;}

.ts-who{display:flex;align-items:center;gap:12px;
  padding-top:17px;border-top:1px solid rgba(255,255,255,.07);}
.ts-av{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;
  border-radius:50%;font-size:15px;font-weight:800;color:#1A1203;
  background:linear-gradient(140deg,#FFD98A,#E8A93C 55%,#B8801F);
  box-shadow:0 6px 16px -6px rgba(232,169,60,.75);}
.ts-meta{min-width:0;}
.ts-meta strong{display:flex;align-items:center;gap:6px;
  font-size:13.5px;font-weight:700;color:#FFF;letter-spacing:-.01em;}
.ts-tick{display:grid;place-items:center;width:14px;height:14px;flex-shrink:0;
  border-radius:50%;background:var(--gold);color:#1A1203;}
.ts-meta span{display:block;margin-top:3px;font-size:11px;color:#807C75;}

.ts-foot{position:relative;z-index:3;
  display:flex;justify-content:center;margin-top:clamp(32px,3.6vw,48px);}

/* ══ SECTIONS ══ */
.sec{position:relative;padding:clamp(62px,7.4vw,104px) 0;overflow:hidden;}
.sec.light{background:var(--paper);color:var(--ink);}

.head{max-width:620px;margin:0 auto clamp(40px,4.6vw,58px);text-align:center;}
.tag{display:inline-block;padding:6px 15px;border-radius:100px;
  background:rgba(232,169,60,.12);border:1px solid var(--lg);
  font-size:10.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;
  color:var(--gold-dim);margin-bottom:16px;}
.ach .tag,.val .tag,.wc .tag{color:var(--gold);}
.nk h2{font-weight:800;font-size:clamp(1.65rem,3.2vw,2.4rem);
  letter-spacing:-.025em;line-height:1.16;margin:0 0 14px;text-wrap:balance;}
.light h2{color:var(--ink);}
.ach .head h2{color:#FFF;}
.head p{font-size:14.5px;line-height:1.72;margin:0;}
.light .head p{color:var(--mute-l);}
.ach .head p{color:var(--mute-d);}

/* ══ CARDS ══ */
.cards{display:grid;gap:16px;}
.c4{grid-template-columns:repeat(4,1fr);}
.card{position:relative;border-radius:14px;padding:28px 24px 30px;overflow:hidden;
  transition:transform .35s var(--ez),border-color .35s,background .35s,box-shadow .35s;}
.card::after{content:'';position:absolute;left:0;top:0;height:2px;width:100%;
  background:var(--gold);transform:scaleX(0);transform-origin:left;
  transition:transform .5s var(--ez);}
.card:hover::after{transform:scaleX(1);}
.card:hover{transform:translateY(-5px);}
.light .card{background:var(--paper-2);border:1px solid var(--ll);}
.light .card:hover{border-color:var(--lg);box-shadow:0 20px 44px -22px rgba(20,20,26,.24);}
.c-i{display:grid;place-items:center;width:46px;height:46px;border-radius:12px;
  background:rgba(232,169,60,.13);color:var(--gold-dim);margin-bottom:18px;
  transition:background .35s,color .35s,transform .35s;}
.card:hover .c-i{background:var(--gold);color:#1A1203;transform:scale(1.06) rotate(-5deg);}
.card h3{font-size:16px;font-weight:700;letter-spacing:-.015em;margin:0 0 9px;}
.light .card h3{color:var(--ink);}
.card p{font-size:14px;line-height:1.7;margin:0;}
.light .card p{color:var(--mute-l);}

/* ══ CTA ══ */
.cta{position:relative;padding:clamp(66px,7.4vw,104px) 0;text-align:center;
  background:radial-gradient(820px 380px at 50% 0%,rgba(232,169,60,.16),transparent 66%),var(--void);
  border-top:1px solid var(--ld);}
.cta h2{color:#FFF;}
.cta p{font-size:15px;color:#A5A099;margin:0 auto 32px;max-width:52ch;}

/* ══════════ RESPONSIVE ══════════ */
@media (min-width:1700px){
  .jn-scene{max-width:1520px;}
  .jn-band{height:clamp(250px,15vw,300px);}
  .jn{--mount-w:46%;--mount-h:88%;--mount-px:60%;}
  .jn-ring{width:54px;height:54px;}
  .ts-card{width:clamp(320px,20vw,368px);}
}
@media (max-width:1400px){
  .jn{--mount-w:54%;--mount-h:88%;--mount-px:62%;}
}
@media (max-width:1180px){
  .jn-text .jn-cell{min-height:140px;}
  .jn{--mount-w:58%;--mount-h:84%;}
  .wc-grid{grid-template-columns:repeat(3,1fr);}
}
@media (max-width:1080px){
  .fp-in{grid-template-columns:1fr;gap:36px;}
  .fp-media{max-width:400px;}
  .fp-badge.b1{right:-4%;}
  .fp-badge.b2{left:-4%;}
  .fp-stats{grid-template-columns:repeat(2,1fr);}
  .fp-stat:nth-child(2n){border-right:1px solid var(--ld);}
  .fp-stat:nth-child(3),.fp-stat:last-child{border-bottom:1px solid var(--ld);}
  .ach-grid{grid-template-columns:repeat(2,1fr);}
  .val-grid{grid-template-columns:repeat(2,1fr);}
}
@media (max-width:1024px){
  .aw2-main{grid-template-columns:1fr;}
  .aw2-media{min-height:clamp(320px,52vw,440px);}
  .aw2-stage{min-height:290px;}
  .aw2-arrow{top:24%;}
  .aw2-strip{grid-template-columns:repeat(3,1fr);}
  .aw2-card:nth-child(n+4){display:none;}
}
@media (max-width:1020px){
  .c4{grid-template-columns:repeat(2,1fr);}
  .val-mv{grid-template-columns:1fr;}
  .wc-grid{grid-template-columns:repeat(2,1fr);}
}

/* ══════════ JOURNEY → MOBILE VERTICAL CLIMB ══════════ */
@media (max-width:980px){
  .jn-scene{display:none;}
  .jn{padding-inline:clamp(16px,4vw,28px);
    background:
      radial-gradient(600px 400px at 84% 18%,rgba(232,169,60,.09),transparent 64%),
      linear-gradient(180deg,#08080B,#0A090C 45%,#08080B);}
  .jn-glow{display:none;}

  .jn-mob{display:block;position:relative;z-index:3;
    max-width:520px;margin:0 auto;padding-left:46px;}

  /* the spine */
  .jn-mtrack{position:absolute;left:19px;top:10px;bottom:10px;width:2px;z-index:0;}
  .jn-mline{position:absolute;inset:0;border-radius:2px;
    background:linear-gradient(180deg,
      rgba(232,169,60,.18) 0%,
      rgba(232,169,60,.55) 14%,
      rgba(232,169,60,.85) 70%,
      #FFE7B0 96%);
    box-shadow:0 0 12px -2px rgba(232,169,60,.4);}

  /* base camp / summit markers */
  .jn-mmark{position:relative;z-index:2;
    display:flex;align-items:center;gap:14px;
    margin-left:-46px;padding-left:6px;}
  .jn-mmark.start{margin-bottom:22px;}
  .jn-mmark.end{margin-top:6px;}
  .jn-mmark-dot{display:grid;place-items:center;
    width:26px;height:26px;margin-left:7px;flex-shrink:0;
    border-radius:50%;background:#0B0A0D;
    border:1.5px dashed rgba(232,169,60,.5);}
  .jn-mmark-dot::after{content:'';width:6px;height:6px;border-radius:50%;
    background:var(--gold-dim);}
  .jn-mmark-peak{display:grid;place-items:center;
    width:40px;height:40px;flex-shrink:0;border-radius:50%;
    color:#1A1203;background:linear-gradient(140deg,#FFE7B0,#E8A93C 60%,#C08420);
    box-shadow:0 0 26px -4px rgba(232,169,60,.95);}
  .jn-mmark-t{font-size:9.5px;font-weight:800;letter-spacing:.24em;
    text-transform:uppercase;color:var(--gold-dim);}
  .jn-mmark-t.gold{color:var(--gold-lit);font-size:10.5px;}

  /* each milestone */
  .jn-mstep{position:relative;z-index:2;padding-bottom:16px;}
  .jn-mstep.last{padding-bottom:20px;}

  .jn-mnode{position:absolute;left:-46px;top:14px;z-index:3;
    display:grid;place-items:center;width:38px;height:38px;
    border-radius:50%;color:var(--gold);
    background:radial-gradient(circle at 50% 28%,#1B1610,#0A090B);
    border:1.5px solid rgba(232,169,60,.65);
    box-shadow:0 0 0 5px #09080B,0 0 20px -4px rgba(232,169,60,.75);}

  .jn-mcard{position:relative;overflow:hidden;
    padding:16px 18px 18px;border-radius:14px;
    background:linear-gradient(158deg,rgba(23,21,19,.9),rgba(12,11,14,.94));
    border:1px solid rgba(255,255,255,.07);}
  .jn-mcard::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;
    background:linear-gradient(180deg,var(--gold),rgba(232,169,60,.15));}
  .jn-mstep.last .jn-mcard{border-color:rgba(232,169,60,.45);
    background:linear-gradient(158deg,rgba(38,30,16,.85),rgba(13,11,13,.94));
    box-shadow:0 18px 44px -24px rgba(232,169,60,.8);}

  .jn-mtop{display:flex;align-items:baseline;justify-content:space-between;
    gap:12px;margin-bottom:8px;}
  .jn-my{font-size:22px;font-weight:800;line-height:1;letter-spacing:-.02em;
    color:var(--gold);font-variant-numeric:tabular-nums;}
  .jn-mcount{font-size:10px;font-weight:700;letter-spacing:.12em;
    color:rgba(232,169,60,.45);font-variant-numeric:tabular-nums;}
  .jn-mcount i{font-style:normal;opacity:.55;}

  .jn-mcard h3{margin:0 0 8px;font-size:15px;font-weight:700;
    line-height:1.34;letter-spacing:-.02em;color:#FFF;}
  .jn-mcard p{margin:0;font-size:12.5px;line-height:1.75;color:#95918A;}

  .jn-quote{margin-top:clamp(26px,4vw,36px);}
}

@media (max-width:900px){
  .fd-in{grid-template-columns:1fr;gap:34px;}
  .fd-left{max-width:460px;}
  .fd-frame{aspect-ratio:5/4;}
  .fd-stage{min-height:220px;}
  .fd-left::after{left:-10px;top:16px;right:16px;bottom:-12px;}
}
@media (max-width:760px){
  .head{text-align:left;}
  .head.center-d{text-align:left;}
  .head.center-d br{display:none;}
  .jn-head{text-align:left;}
  .jn-head br{display:none;}
  .jn-quote{text-align:left;padding:24px 20px;}
  .jn-qm{left:22px;transform:none;}
  .ach-quote{text-align:left;}
  .ach-qm{left:24px;transform:none;}
  .aw2-head{text-align:left;}
  .aw2-strip{grid-template-columns:repeat(2,1fr);}
  .aw2-card:nth-child(n+3){display:none;}
  .wc-foot{flex-direction:column;align-items:flex-start;}
  .ts-card{width:clamp(250px,72vw,290px);padding:22px 22px 18px;}
  .ts-mark{font-size:80px;}
  .ts-score{gap:13px;padding:12px 20px 12px 18px;}
  .ts-score-n{font-size:29px;}
}
@media (max-width:520px){
  .c4,.ach-grid,.val-grid,.wc-grid{grid-template-columns:1fr;}
  .nk .btn{width:100%;justify-content:center;}
  .fp-frame{border-radius:16px;}
  .fp-ring{display:none;}
  .fp-badge{padding:10px 14px;}
  .fp-badge b{font-size:17px;}
  .fp-badge i{font-size:8.5px;}
  .fp-badge.b1{right:-2%;top:6%;}
  .fp-badge.b2{left:-2%;bottom:8%;}
  .fp-stats{grid-template-columns:1fr;}
  .fp-stat{border-right:1px solid var(--ld);}
  .fp-stat:nth-child(3){border-bottom:none;}
  .fd-frame{aspect-ratio:1;border-radius:16px;}
  .fd-stage{min-height:264px;padding:20px 18px;}
  .fd-slide{inset:20px 18px;}
  .fd-thumbs{gap:7px;}
  .fd-thumb{border-radius:9px;}
  .fd-left::after{display:none;}
  .jn-mob{padding-left:42px;}
  .jn-mtrack{left:17px;}
  .jn-mnode{left:-42px;width:34px;height:34px;}
  .jn-mmark{margin-left:-42px;}
  .jn-mmark-dot{margin-left:5px;}
  .jn-my{font-size:20px;}
  .jn-mcard{padding:15px 16px 17px;}
  .aw2-media{min-height:300px;border-radius:16px;}
  .aw2-ghost{font-size:60px;}
  .aw2-stage{min-height:320px;}
  .aw2-slide h3{font-size:1.3rem;}
  .aw2-strip{grid-template-columns:1fr;}
  .aw2-card:nth-child(n+2){display:none;}
  .aw2-card{flex-direction:row;align-items:stretch;}
  .aw2-card-img{width:88px;height:auto;flex-shrink:0;}
  .aw2-arrow{width:42px;height:42px;}
  .wc-foot .btn{width:100%;}
  .ts-head h2{font-size:1.5rem;}
  .ts-foot .btn{width:auto;}
}
@media (prefers-reduced-motion:reduce){
  [data-rv]{opacity:1;transform:none;}
  .jn-node[data-rv]{opacity:1;transform:translate(-50%,50%);}
  .jn-stem[data-rv]{opacity:1;transform:translateX(-50%);}
  .fp-badge{animation:none;}
  .fd-img,.aw2-img{transition:opacity .2s;transform:none;}
  .fd-bar i{animation:none;transform:scaleX(1);}
  .fp-kick::before{animation:none;}
  .jn-path{stroke-dashoffset:0;animation:none;}
  .jn-tip{opacity:1;animation:none;}
  .aw2-ghost,.aw2-year{animation:none;}
  .ts-track{animation:none;}
  .ts-row{-webkit-mask-image:none;mask-image:none;overflow-x:auto;}
  .nk *{transition-duration:.01ms !important;}
}
`;
