import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/* save the uploaded desk image here */
const HERO_IMG = "/free-learning-hero.webp";

/* ══ CLASS SETTINGS — the only things you change when the schedule changes ══ */
/* TODO: real meeting link (Zoom or Google Meet) */
const JOIN_LINK = "https://meet.google.com/";
const PLATFORM = "Google Meet";

/* days: 0=Sun … 6=Sat.  Time is in IST (UTC+5:30). */
const CLASS = {
  days: [1, 2, 3, 4, 5],
  hour: 21,
  minute: 30,
  durationMin: 60,
  label: "9:30 PM IST",
  dayLabel: "Monday – Friday",
};

/* ══ FOUNDER VIDEO — portrait / reel format ══ */
/* Put both files in client/public/ */
const VIDEO_FILE = "/founder-message.MOV";
/* A still frame from the video, same 9:16 shape. Required. */
// const VIDEO_POSTER = "/founder-message-poster.jpg";

/* digits only — no +, no spaces */
const WHATSAPP = "919660082686";
const WA_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent("Hi, I'd like to join the free live classes.")}`;
const COMMUNITY_LINK = "https://whatsapp.com/channel/0029VbCxNPgBPzjeHCY4Ly2M";

/* ══ FREE RESOURCES — put the PDFs in client/public/resources/ ══ */
/* TODO: real PDFs. Delete any entry you don't have yet. */
const RESOURCES = [
  {
    t: "Trade Journal Template",
    d: "The journal we use ourselves. Log entries, exits, and the reason behind each one.",
    file: "/resources/trade-journal.pdf",
    size: "PDF · 1 page",
    icon: "pen",
  },
  {
    t: "Risk & Position Sizing Sheet",
    d: "Work out your position size from account balance and stop distance, before you enter.",
    file: "/resources/risk-sizing.pdf",
    size: "PDF · 2 pages",
    icon: "shield",
  },
  {
    t: "Market Structure Cheat Sheet",
    d: "Higher highs, lower lows, break of structure — the vocabulary, on one page.",
    file: "/resources/market-structure.pdf",
    size: "PDF · 1 page",
    icon: "chart",
  },
  {
    t: "Beginner's Glossary",
    d: "Every term used in the classes, explained in plain language. Start here if you're new.",
    file: "/resources/glossary.pdf",
    size: "PDF · 6 pages",
    icon: "book",
  },
];

const I = {
  arrow: "M5 12h13M12 5l7 7-7 7",
  down: "M12 4v13M6 12l6 6 6-6",
  video:
    "M23 7l-7 5 7 5V7zM14 5H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z",
  playSolid: "M8 5.5v13l11-6.5z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9",
  cal: "M7 3v3M17 3v3M3.5 9h17M5 5h14a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 19 21H5a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 5 5z",
  chart: "M3 3v18h18M7 15l3.5-4 3 2.5L21 7",
  book: "M4 4.5A2.5 2.5 0 0 1 6.5 2H20v16H6.5A2.5 2.5 0 0 0 4 20.5zM4 19.5V4.5",
  shield: "M12 22s8-3.5 8-10V5.5L12 2 4 5.5V12c0 6.5 8 10 8 10zM9 12l2 2 4-4",
  brain:
    "M9.5 3A3.5 3.5 0 0 0 6 6.5v.6A3 3 0 0 0 4 10a3 3 0 0 0 1 2.2A3 3 0 0 0 6 17a3.5 3.5 0 0 0 3.5 3.5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM14.5 3A3.5 3.5 0 0 1 18 6.5v.6a3 3 0 0 1 2 2.9 3 3 0 0 1-1 2.2 3 3 0 0 1-1 4.8 3.5 3.5 0 0 1-3.5 3.5c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2z",
  users:
    "M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M22 20v-1.5a4 4 0 0 0-3-3.9M16 4.1a4 4 0 0 1 0 7.8",
  check: "M20 6L9 17l-5-5",
  ban: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8",
  chev: "M6 9l6 6 6-6",
  spark: "M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z",
  monitor: "M3 4h18v12H3zM8 20h8M12 16v4",
  pen: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7.5 18.5 3 20l1.5-4.5z",
  doc: "M8 3h8l4 4v14H4V3h4zM15 3v5h5M8 13h8M8 17h5",
  dl: "M12 3v11M7.5 10L12 14.5 16.5 10M4 20h16",
  wa: "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.58-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z",
  globe:
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.3 2.4 3.5 5.4 3.5 9s-1.2 6.6-3.5 9c-2.3-2.4-3.5-5.4-3.5-9S9.7 5.4 12 3z",
  seed: "M12 21v-7M12 14c0-3.3-2.7-6-6-6 0 3.3 2.7 6 6 6zM12 14c0-3.9 3.1-7 7-7 0 3.9-3.1 7-7 7z",
  target:
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
};

const Ico = ({ d, size = 22, sw = 1.6, fill = "none" }) => (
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

/* ── next session, computed from IST settings ── */
const IST_OFFSET_MIN = 330;

function nextSession(now = new Date()) {
  for (let i = 0; i <= 8; i++) {
    const probe = new Date(now.getTime() + i * 86400000);
    const istProbe = new Date(probe.getTime() + IST_OFFSET_MIN * 60000);
    const dow = istProbe.getUTCDay();
    if (!CLASS.days.includes(dow)) continue;

    const startUTC =
      Date.UTC(
        istProbe.getUTCFullYear(),
        istProbe.getUTCMonth(),
        istProbe.getUTCDate(),
        CLASS.hour,
        CLASS.minute,
      ) -
      IST_OFFSET_MIN * 60000;

    const endUTC = startUTC + CLASS.durationMin * 60000;
    if (now.getTime() < endUTC)
      return { start: new Date(startUTC), end: new Date(endUTC) };
  }
  return null;
}

function LiveCard() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const now = new Date();
  const s = nextSession(now);
  const live = s && now >= s.start;

  let d = 0,
    h = 0,
    m = 0,
    sec = 0;
  if (s && !live) {
    const ms = s.start - now;
    d = Math.floor(ms / 86400000);
    h = Math.floor((ms / 3600000) % 24);
    m = Math.floor((ms / 60000) % 60);
    sec = Math.floor((ms / 1000) % 60);
  }

  const dateLabel = s
    ? s.start.toLocaleDateString(undefined, {
        weekday: "long",
        day: "numeric",
        month: "short",
      })
    : "";
  const localTime = s
    ? s.start.toLocaleTimeString(undefined, {
        hour: "numeric",
        minute: "2-digit",
      })
    : "";

  return (
    <div className={"fl-live" + (live ? " on-air" : "")} key={tick % 2}>
      <span className="fl-live-glow" aria-hidden="true" />
      <span className="fl-live-edge" aria-hidden="true" />

      <div className="fl-live-head">
        <span className={"fl-badge" + (live ? " red" : "")}>
          <i aria-hidden="true" />
          {live ? "Live now" : "Next session"}
        </span>
        <span className="fl-live-plat">
          <Ico d={I.video} size={13} sw={2} />
          {PLATFORM}
        </span>
      </div>

      <h3>{live ? "The class has started" : dateLabel}</h3>

      <div className="fl-live-when">
        <span>
          <Ico d={I.clock} size={14} />
          {CLASS.label}
        </span>
        <b aria-hidden="true">·</b>
        {/* <span>{localTime} your time</span> */}
      </div>

      {!live && s && (
        <div className="fl-cd">
          {[
            ["Days", d],
            ["Hrs", h],
            ["Min", m],
            ["Sec", sec],
          ].map(([k, v]) => (
            <span className="fl-cd-b" key={k}>
              <b>{String(v).padStart(2, "0")}</b>
              <i>{k}</i>
            </span>
          ))}
        </div>
      )}

      <a
        className={"fl-btn full " + (live ? "red" : "gold")}
        href={JOIN_LINK}
        target="_blank"
        rel="noopener noreferrer"
      >
        {live ? "Join the class now" : "Open the class link"}
        <Ico d={I.arrow} size={15} />
      </a>

      <p className="fl-live-note">
        Same link every session — save it once and it works for every class. No
        registration, no payment, no card.
      </p>
    </div>
  );
}

/* ── founder reel: portrait, self-hosted, poster until played ── */
function FounderReel() {
  const [playing, setPlaying] = useState(false);
  const vid = useRef(null);

  const start = () => {
    setPlaying(true);
    requestAnimationFrame(() => vid.current?.play().catch(() => {}));
  };

  return (
    <div className="fl-reel">
      <span className="fl-reel-glow" aria-hidden="true" />
      <span className="fl-reel-ring" aria-hidden="true" />

      <div className="fl-reel-phone">
        <video
          ref={vid}
          className="fl-reel-vid"
          src={VIDEO_FILE}
          // poster={VIDEO_POSTER}
          controls={playing}
          playsInline
          preload="metadata"
          onEnded={() => setPlaying(false)}
        />

        {!playing && (
          <button
            type="button"
            className="fl-reel-cover"
            onClick={start}
            aria-label="Play the founder's message"
          >
            <span className="fl-reel-scrim" aria-hidden="true" />

            <span className="fl-reel-tag">
              <i aria-hidden="true" />
              Watch first
            </span>

            <span className="fl-reel-play">
              <Ico d={I.playSolid} size={22} fill="currentColor" />
            </span>

            <span className="fl-reel-cap">
              <b>A word from Rohit</b>
              <small>Who the classes are for</small>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

/* what a session covers */
const FORMAT = [
  {
    n: "01",
    icon: I.chart,
    t: "Market review",
    d: "We start with what the market actually did — structure, key levels and what changed since the last session.",
    mins: "10 min",
  },
  {
    n: "02",
    icon: I.book,
    t: "The concept of the day",
    d: "One idea taught properly: price action, market structure, an order type, a risk rule. Plain language, not jargon.",
    mins: "20 min",
  },
  {
    n: "03",
    icon: I.monitor,
    t: "Live chart walkthrough",
    d: "The concept applied to real charts and current conditions, so you see how it looks in practice rather than in theory.",
    mins: "20 min",
  },
  {
    n: "04",
    icon: I.users,
    t: "Questions",
    d: "Open floor. Ask anything — including the questions you think are too basic to ask.",
    mins: "10 min",
  },
];

/* three quick points beside the reel */
const WATCH_POINTS = [
  {
    icon: I.clock,
    t: "One hour, every weekday",
    d: "Same time, same link. Nothing to book and nothing to remember beyond the time.",
  },
  {
    icon: I.seed,
    t: "Built for beginners",
    d: "Rohit assumes you've never placed a trade. Nobody is left behind on jargon.",
  },
  {
    icon: I.shield,
    t: "Risk before opportunity",
    d: "Capital protection comes first in every session, not as an afterthought at the end.",
  },
];

/* topics — drawn from the brief's "Topics Covered" list */
const TOPICS = [
  {
    icon: I.seed,
    t: "Market fundamentals",
    items: [
      "Stock-market fundamentals",
      "Forex-market fundamentals",
      "Equity and cash markets",
      "Futures and options",
    ],
  },
  {
    icon: I.chart,
    t: "Technical analysis",
    items: [
      "Price action",
      "Chart patterns",
      "Trendlines and market structure",
      "Support and resistance",
    ],
  },
  {
    icon: I.shield,
    t: "Risk and capital",
    items: [
      "Order types",
      "Stop-loss and target planning",
      "Risk-to-reward ratios",
      "Capital protection",
    ],
  },
  {
    icon: I.brain,
    t: "Psychology and discipline",
    items: [
      "Fear, greed and overtrading",
      "Revenge trading",
      "Professional trading discipline",
      "Live-market examples",
    ],
  },
];

const FOR_WHO = [
  {
    icon: I.seed,
    t: "Complete beginners",
    d: "You've never placed a trade and don't know where to start. Sessions assume exactly that.",
  },
  {
    icon: I.target,
    t: "Self-taught traders",
    d: "You've been trading a while but without a system, and the results show it.",
  },
  {
    icon: I.globe,
    t: "Anyone, anywhere",
    d: "Sessions run in English and are open to students in India, the UAE and beyond.",
  },
];

const BRING = [
  "A notebook — writing it down beats screenshotting it",
  "A charting platform open if you have one, but not essential",
  "Questions from your own trading, however basic",
  "An hour where you won't be interrupted",
];

const NOPE = [
  {
    t: "We don't give buy and sell calls",
    d: "The sessions teach you to read the market yourself. We analyse charts to explain a concept, never to tell you what to enter.",
  },
  {
    t: "We don't promise returns",
    d: "Nobody honestly can. Anyone showing you a guaranteed monthly percentage is selling something other than education.",
  },
  {
    t: "We don't ask for money",
    d: "The live class is genuinely free. No card, no trial that converts, no upsell mid-session.",
  },
];

const FAQ = [
  {
    q: "Is it actually free?",
    a: "Yes. No card, no registration, no trial period. Open the link at the class time and join. If we ever run a paid programme it will be clearly separate from this.",
  },
  {
    q: "Do I need any experience?",
    a: "None. Sessions are built so a complete beginner can follow, and the concepts stand alone rather than assuming you were there last week.",
  },
  {
    q: "What if I miss a session?",
    a: "Just join the next one. Because each class covers one concept end to end, missing a day doesn't leave you behind.",
  },
  {
    q: "Do I need to install anything?",
    a: `${PLATFORM} runs in a browser on desktop, or through its free app on mobile. Nothing else is required.`,
  },
  {
    q: "Will you tell me what to buy?",
    a: "No. We analyse charts to teach you how to read them — that's education, not a recommendation. Any trade you place is your own decision and your own risk.",
  },
  {
    q: "Can I ask questions during the class?",
    a: "Yes, and the last stretch is set aside for exactly that. There's no such thing as a question too basic.",
  },
];

export default function FreeLearning() {
  const root = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [openTopic, setOpenTopic] = useState(0);

  useEffect(() => {
    const els = root.current?.querySelectorAll("[data-rv]");
    if (!els?.length) return;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.06, rootMargin: "0px 0px -60px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="fl" ref={root}>
      <style>{CSS}</style>

      {/* ═══════════ HERO ═══════════ */}
      <section
        className="fl-hero"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      >
        <span className="fl-hero-scrim" aria-hidden="true" />
        <span className="fl-hero-glow" aria-hidden="true" />

        <div className="fl-wrap fl-hero-in">
          <div className="fl-hero-txt">
            <span className="fl-kick">
              <Ico d={I.spark} size={13} />
              Free live classes
            </span>
            <h1>
              Learn the markets.
              <br />
              <em>Every weekday. No charge.</em>
            </h1>
            <p>
              One live class, one hour, taught by Rohit Jain. Market structure,
              risk, psychology and execution — explained the way they should
              have been explained to you the first time.
            </p>

            <div className="fl-hero-facts">
              <span>
                <Ico d={I.cal} size={14} />
                {CLASS.dayLabel}
              </span>
              <span>
                <Ico d={I.clock} size={14} />
                {CLASS.label}
              </span>
              <span>
                <Ico d={I.video} size={14} />
                On {PLATFORM}
              </span>
            </div>

            <div className="fl-acts">
              <a href="#fl-join" className="fl-btn gold">
                Join the next class <Ico d={I.down} size={15} />
              </a>
              <a href="#fl-resources" className="fl-btn line">
                Free resources <Ico d={I.dl} size={15} />
              </a>
            </div>
          </div>

          <div className="fl-hero-card" id="fl-join">
            <LiveCard />
          </div>
        </div>
      </section>

      {/* ═══════════ FOUNDER REEL + COMMUNITY ═══════════ */}
      <section className="fl-watch">
        <span className="fl-glow left" aria-hidden="true" />

        <div className="fl-wrap fl-watch-in">
          <div className="fl-watch-vid" data-rv>
            <FounderReel />
          </div>

          <div
            className="fl-watch-txt"
            data-rv
            style={{ transitionDelay: "90ms" }}
          >
            <span className="fl-sep left">
              <i aria-hidden="true" />
              Start here
            </span>
            <h2>
              A minute with <em>the founder</em>
            </h2>
            <p className="fl-watch-lead">
              What the classes cover, who they're for, and what to expect on
              your first evening. Then join the community and you'll get a nudge
              before each session starts.
            </p>

            <ul className="fl-points">
              {WATCH_POINTS.map((p) => (
                <li key={p.t}>
                  <span className="fl-points-i">
                    <Ico d={p.icon} size={17} />
                  </span>
                  <span className="fl-points-t">
                    <b>{p.t}</b>
                    <small>{p.d}</small>
                  </span>
                </li>
              ))}
            </ul>

            {/* ── community card ── */}
            <div className="fl-comm">
              <span className="fl-comm-i">
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d={I.wa} />
                </svg>
              </span>

              <div className="fl-comm-t">
                <b>Join the WhatsApp community</b>
                <small>
                  Class reminders, market notes, and new resources the moment
                  they're added.
                </small>
              </div>

              <a
                className="fl-btn wa"
                href={COMMUNITY_LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d={I.wa} />
                </svg>
                Join now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SESSION FORMAT ═══════════ */}
      <section className="fl-fmt">
        <div className="fl-wrap">
          <header className="fl-head center" data-rv>
            <span className="fl-sep">
              <i aria-hidden="true" />
              How a session runs
              <i aria-hidden="true" />
            </span>
            <h2>
              Sixty minutes, <em>same shape every time</em>
            </h2>
            <p>
              No wandering, no filler. You know what you're getting before you
              open the link.
            </p>
          </header>

          <div className="fl-fmt-grid">
            <span className="fl-fmt-rail" aria-hidden="true" />
            {FORMAT.map((f, i) => (
              <article
                className="fl-fmt-c"
                key={f.n}
                data-rv
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <span className="fl-fmt-top">
                  <span className="fl-fmt-i">
                    <Ico d={f.icon} size={21} />
                  </span>
                  <span className="fl-fmt-min">{f.mins}</span>
                </span>
                <span className="fl-fmt-n">{f.n}</span>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FREE RESOURCES ═══════════ */}
      {/* <section className="fl-res" id="fl-resources">
        <span className="fl-glow" aria-hidden="true" />
        <div className="fl-wrap">
          <header className="fl-head center" data-rv>
            <span className="fl-sep">
              <i aria-hidden="true" />
              Free downloads
              <i aria-hidden="true" />
            </span>
            <h2>
              Take the sheets <em>with you</em>
            </h2>
            <p>
              The same templates and reference sheets used in the classes. No
              email required — click and they download.
            </p>
          </header>

          <div className="fl-res-grid">
            
            {RESOURCES.map((r, i) => (
              <a
                className="fl-res-c"
                key={r.t}
                href={r.file}
                download
                data-rv
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <span className="fl-res-i">
                  <Ico d={I[r.icon]} size={20} />
                </span>
                <span className="fl-res-t">
                  <b>{r.t}</b>
                  <small>{r.d}</small>
                  <em>{r.size}</em>
                </span>
                <span className="fl-res-dl">
                  <Ico d={I.dl} size={17} sw={2} />
                </span>
              </a>
            ))}
          </div>

          <p className="fl-res-note" data-rv>
            These are educational templates, not trading advice. New sheets are
            shared in the WhatsApp community first.
          </p>
        </div>
      </section> */}

      {/* ═══════════ TOPICS ═══════════ */}
      <section className="fl-top">
        <span className="fl-glow" aria-hidden="true" />
        <div className="fl-wrap fl-top-grid">
          <div data-rv>
            <span className="fl-sep left">
              <i aria-hidden="true" />
              What gets covered
            </span>
            <h2>
              The whole framework, <em>one piece at a time</em>
            </h2>
            <p className="fl-top-lead">
              Sessions rotate through four areas. Each class stands alone, so
              there's no wrong week to start.
            </p>

            <div className="fl-pillars">
              {[
                "Market Knowledge",
                "Risk Management",
                "Trading Psychology",
                "Disciplined Execution",
              ].map((p) => (
                <span className="fl-pillar" key={p}>
                  <Ico d={I.check} size={12} sw={2.6} />
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div
            className="fl-topics"
            data-rv
            style={{ transitionDelay: "90ms" }}
          >
            {TOPICS.map((t, i) => (
              <div
                className={"fl-topic" + (openTopic === i ? " on" : "")}
                key={t.t}
              >
                <button
                  type="button"
                  className="fl-topic-q"
                  aria-expanded={openTopic === i}
                  onClick={() => setOpenTopic(openTopic === i ? -1 : i)}
                >
                  <span className="fl-topic-i">
                    <Ico d={t.icon} size={18} />
                  </span>
                  <span className="fl-topic-t">{t.t}</span>
                  <Ico d={I.chev} size={16} />
                </button>
                <div className="fl-topic-a">
                  <div>
                    <ul>
                      {t.items.map((it) => (
                        <li key={it}>
                          <Ico d={I.check} size={12} sw={2.6} />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ WHO IT'S FOR + WHAT TO BRING ═══════════ */}
      <section className="fl-who">
        <div className="fl-wrap">
          <header className="fl-head center" data-rv>
            <span className="fl-sep">
              <i aria-hidden="true" />
              Who it's for
              <i aria-hidden="true" />
            </span>
            <h2>
              Start wherever <em>you actually are</em>
            </h2>
          </header>

          <div className="fl-who-grid">
            {FOR_WHO.map((w, i) => (
              <article
                className="fl-who-c"
                key={w.t}
                data-rv
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <span className="fl-who-i">
                  <Ico d={w.icon} size={20} />
                </span>
                <h3>{w.t}</h3>
                <p>{w.d}</p>
              </article>
            ))}
          </div>

          <div className="fl-bring" data-rv>
            <div className="fl-bring-l">
              <span className="fl-bring-i">
                <Ico d={I.pen} size={20} />
              </span>
              <div>
                <b>What to bring</b>
                <small>Nothing you have to buy.</small>
              </div>
            </div>
            <ul>
              {BRING.map((b) => (
                <li key={b}>
                  <Ico d={I.check} size={13} sw={2.6} />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ═══════════ WHAT WE DON'T DO ═══════════ */}
      <section className="fl-nope">
        <div className="fl-wrap fl-nope-grid">
          <div data-rv>
            <span className="fl-sep left">
              <i aria-hidden="true" />
              Worth saying plainly
            </span>
            <h2>
              What these classes <em>are not</em>
            </h2>
            <p className="fl-top-lead">
              The industry rarely says this out loud, so we will.
            </p>
          </div>

          <ul
            className="fl-nope-list"
            data-rv
            style={{ transitionDelay: "80ms" }}
          >
            {NOPE.map((n) => (
              <li key={n.t}>
                <span className="fl-nope-i">
                  <Ico d={I.ban} size={16} />
                </span>
                <div>
                  <b>{n.t}</b>
                  <p>{n.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ═══════════ FOUNDER NOTE ═══════════ */}
      <section className="fl-quote-sec">
        <div className="fl-wrap">
          <figure className="fl-quote" data-rv>
            <span className="fl-quote-i">
              <Ico d={I.spark} size={18} />
            </span>
            <blockquote>
              When I started, access to structured and practical education was
              limited. I founded the academy to share what I learned the slow
              way — so my mission isn't followers who depend on tips, it's
              learners who can decide for themselves.
            </blockquote>
            <figcaption>
              <b>Rohit Jain</b>
              <span>Founder, Nishkam Trading Academy</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section className="fl-faq">
        <div className="fl-wrap fl-faq-grid">
          <div data-rv>
            <span className="fl-sep left">
              <i aria-hidden="true" />
              Before your first class
            </span>
            <h2>
              Questions people <em>ask first</em>
            </h2>
            <p className="fl-top-lead">
              If yours isn't here, message us and you'll get a straight answer.
            </p>
            <a
              className="fl-btn wa"
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={I.wa} />
              </svg>
              Ask on WhatsApp
            </a>
          </div>

          <div className="fl-faqs" data-rv style={{ transitionDelay: "80ms" }}>
            {FAQ.map((f, i) => (
              <div
                className={"fl-faq-i" + (openFaq === i ? " on" : "")}
                key={f.q}
              >
                <button
                  type="button"
                  className="fl-faq-q"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <Ico d={I.chev} size={17} />
                </button>
                <div className="fl-faq-a">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CLOSING ═══════════ */}
      <section className="fl-close">
        <div className="fl-wrap">
          <div className="fl-cta" data-rv>
            <div className="fl-cta-t">
              <span className="fl-sep">
                <i aria-hidden="true" />
                Tonight
                <i aria-hidden="true" />
              </span>
              <h2>
                The next class starts <em>{CLASS.label}</em>
              </h2>
              <p>
                Same link every session. Open it and sit in — nobody will ask
                you for anything.
              </p>
            </div>
            <div className="fl-cta-acts">
              <a
                href={JOIN_LINK}
                className="fl-btn gold"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open the class link <Ico d={I.arrow} size={15} />
              </a>
              <Link to="/contact" className="fl-btn line">
                Talk to the team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const CSS = `
.fl{
  --gold:#E8A93C;--gold-dim:#C98F26;--gold-lit:#FFD98A;
  --void:#08080B;--void-2:#0E0E14;--card:#13121A;
  --paper:#EEEBE4;--mute:#8E8A82;--dim:#66635D;
  --wa:#25D366;--wa-2:#1DA851;
  --live:#E0564B;--up:#4CC98A;
  --ld:rgba(255,255,255,.075);--lg:rgba(232,169,60,.26);
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;
  --ez:cubic-bezier(.22,.7,.3,1);
  font-family:var(--fh);background:var(--void);color:var(--paper);
}
.fl *{font-family:inherit;box-sizing:border-box;}
.fl-wrap{max-width:1300px;margin:0 auto;padding:0 clamp(18px,3.4vw,48px);
  position:relative;z-index:2;}
.fl em{font-style:normal;color:var(--gold);}
.fl a{text-decoration:none;color:inherit;}
.fl :focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:8px;}

[data-rv]{opacity:0;transform:translateY(24px);
  transition:opacity .8s var(--ez),transform .8s var(--ez);}
[data-rv].in{opacity:1;transform:none;}

/* ── shared ── */
.fl-kick{display:inline-flex;align-items:center;gap:9px;margin-bottom:16px;
  padding:7px 17px;border-radius:100px;
  background:rgba(232,169,60,.12);border:1px solid var(--lg);
  font-size:10px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold);}
.fl-sep{display:inline-flex;align-items:center;gap:12px;margin-bottom:14px;
  font-size:10px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;
  color:var(--gold);}
.fl-sep i{width:26px;height:1px;background:linear-gradient(90deg,transparent,var(--gold));}
.fl-sep i:last-child{background:linear-gradient(90deg,var(--gold),transparent);}
.fl-sep.left i:first-child{background:linear-gradient(90deg,var(--gold),transparent);}

.fl-head h2,.fl-top-grid h2,.fl-nope-grid h2,.fl-faq-grid h2,.fl-cta-t h2,.fl-watch-txt h2{
  margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.25rem);font-weight:800;
  line-height:1.16;letter-spacing:-.03em;color:#FFF;text-wrap:balance;}
.fl-head p{margin:0;font-size:14px;line-height:1.78;color:var(--mute);max-width:60ch;}
.fl-head.center{text-align:center;margin:0 auto clamp(30px,3.6vw,44px);max-width:680px;}
.fl-head.center p{margin-inline:auto;}
.fl-top-lead{margin:0 0 22px;font-size:13.5px;line-height:1.78;color:var(--mute);max-width:40ch;}

.fl-btn{position:relative;overflow:hidden;isolation:isolate;
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  padding:14px 28px;border-radius:9px;border:1.5px solid transparent;cursor:pointer;
  font-family:var(--fh);font-size:12.5px;font-weight:700;letter-spacing:.03em;
  white-space:nowrap;
  transition:transform .3s,box-shadow .3s,background .3s,color .3s,border-color .3s,filter .3s;}
.fl-btn.full{width:100%;}
.fl-btn svg{transition:transform .3s;flex-shrink:0;}
.fl-btn:hover svg{transform:translateX(3px);}
.fl-btn.gold{background:linear-gradient(135deg,#FFD98A,#E8A93C 52%,#C08420);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.8),inset 0 1px 0 rgba(255,255,255,.45);}
.fl-btn.gold::before{content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.7) 50%,transparent 62%);
  transform:translateX(-130%);transition:transform .85s var(--ez);}
.fl-btn.gold:hover{transform:translateY(-2px);box-shadow:0 16px 34px -12px rgba(232,169,60,.95);}
.fl-btn.gold:hover::before{transform:translateX(130%);}
.fl-btn.red{background:linear-gradient(135deg,#F06B5F,#E0564B 55%,#B93A31);color:#FFF;
  box-shadow:0 10px 26px -10px rgba(224,86,75,.9);}
.fl-btn.red:hover{transform:translateY(-2px);filter:brightness(1.06);}
.fl-btn.wa{background:linear-gradient(135deg,var(--wa),var(--wa-2));color:#FFF;
  box-shadow:0 10px 24px -12px rgba(37,211,102,.85);}
.fl-btn.wa:hover{transform:translateY(-2px);filter:brightness(1.07);}
.fl-btn.wa:hover svg{transform:none;}
.fl-btn.line{background:rgba(255,255,255,.04);border-color:rgba(232,169,60,.45);
  color:var(--gold-lit);}
.fl-btn.line:hover{background:rgba(232,169,60,.1);border-color:var(--gold);}
.fl-btn.line:hover svg{transform:translateY(3px);}

/* ══════════ HERO ══════════ */
.fl-hero{position:relative;overflow:hidden;
  background-color:#0A0A0D;background-size:cover;background-position:center right;
  padding:clamp(46px,6vw,90px) 0 clamp(48px,6vw,88px);
  border-bottom:1px solid var(--ld);}
.fl-hero-scrim{position:absolute;inset:0;z-index:1;pointer-events:none;
  background:
    linear-gradient(96deg,rgba(8,8,11,.97) 0%,rgba(8,8,11,.9) 30%,rgba(8,8,11,.55) 52%,rgba(8,8,11,.35) 100%),
    linear-gradient(180deg,rgba(8,8,11,.45),transparent 26%,rgba(8,8,11,.8));}
.fl-hero-glow{position:absolute;right:8%;top:6%;width:520px;height:520px;
  border-radius:50%;pointer-events:none;z-index:1;
  background:radial-gradient(circle,rgba(232,169,60,.13),transparent 66%);filter:blur(70px);}

.fl-hero-in{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,380px);
  gap:clamp(28px,3.6vw,56px);align-items:center;}
.fl-hero-txt{max-width:560px;}
.fl-hero h1{margin:0 0 16px;font-size:clamp(2rem,4.6vw,3.3rem);font-weight:800;
  line-height:1.06;letter-spacing:-.038em;color:#FFF;
  text-shadow:0 2px 34px rgba(0,0,0,.95);}
.fl-hero-txt>p{margin:0 0 clamp(22px,2.6vw,30px);max-width:50ch;
  font-size:clamp(13.5px,1.05vw,15px);line-height:1.8;color:#B4B0A8;
  text-shadow:0 1px 20px rgba(0,0,0,.95);}

.fl-hero-facts{display:flex;gap:clamp(12px,1.8vw,24px);flex-wrap:wrap;
  margin-bottom:clamp(22px,2.6vw,30px);}
.fl-hero-facts span{display:inline-flex;align-items:center;gap:8px;
  font-size:12px;font-weight:600;color:#C8C3BB;}
.fl-hero-facts svg{color:var(--gold);flex-shrink:0;}

.fl-acts{display:flex;gap:11px;flex-wrap:wrap;}

/* ── live card ── */
.fl-hero-card{position:relative;z-index:3;scroll-margin-top:120px;}
.fl-live{position:relative;overflow:hidden;
  padding:clamp(22px,2.4vw,28px);border-radius:20px;
  background:linear-gradient(158deg,rgba(23,22,30,.94),rgba(12,11,17,.96));
  border:1px solid var(--lg);backdrop-filter:blur(14px);
  box-shadow:0 40px 90px -44px rgba(0,0,0,.98),
             0 0 60px -32px rgba(232,169,60,.4),
             inset 0 1px 0 rgba(255,255,255,.05);}
.fl-live.on-air{border-color:rgba(224,86,75,.55);
  box-shadow:0 40px 90px -44px rgba(0,0,0,.98),
             0 0 60px -28px rgba(224,86,75,.65);}
.fl-live-edge{position:absolute;left:0;right:0;top:0;height:2px;
  background:linear-gradient(90deg,transparent,var(--gold-lit),transparent);}
.fl-live.on-air .fl-live-edge{background:linear-gradient(90deg,transparent,#F5A69E,transparent);}
.fl-live-glow{position:absolute;top:-40%;right:-20%;width:340px;height:340px;
  border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,rgba(232,169,60,.18),transparent 66%);filter:blur(50px);}
.fl-live.on-air .fl-live-glow{background:radial-gradient(circle,rgba(224,86,75,.22),transparent 66%);}

.fl-live-head{position:relative;display:flex;align-items:center;
  justify-content:space-between;gap:12px;margin-bottom:18px;}
.fl-badge{display:inline-flex;align-items:center;gap:8px;
  padding:6px 14px;border-radius:100px;
  background:rgba(232,169,60,.13);border:1px solid rgba(232,169,60,.34);
  font-size:9.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;
  color:var(--gold-lit);}
.fl-badge i{width:6px;height:6px;border-radius:50%;background:var(--gold);
  box-shadow:0 0 0 0 rgba(232,169,60,.8);animation:flBlip 2.2s ease-out infinite;}
.fl-badge.red{background:rgba(224,86,75,.16);border-color:rgba(224,86,75,.45);
  color:#F5A69E;}
.fl-badge.red i{background:var(--live);
  box-shadow:0 0 0 0 rgba(224,86,75,.85);animation-duration:1.3s;}
@keyframes flBlip{70%{box-shadow:0 0 0 8px rgba(232,169,60,0)}100%{box-shadow:0 0 0 0 rgba(232,169,60,0)}}
.fl-live-plat{display:inline-flex;align-items:center;gap:7px;
  font-size:10.5px;font-weight:600;color:var(--dim);}
.fl-live-plat svg{color:var(--gold-dim);flex-shrink:0;}

.fl-live h3{position:relative;margin:0 0 10px;font-size:clamp(1.1rem,1.9vw,1.4rem);
  font-weight:800;letter-spacing:-.028em;color:#FFF;}
.fl-live-when{position:relative;display:flex;align-items:center;gap:9px;
  flex-wrap:wrap;margin-bottom:20px;
  font-size:12px;font-weight:600;color:var(--mute);}
.fl-live-when span{display:inline-flex;align-items:center;gap:7px;}
.fl-live-when svg{color:var(--gold-dim);flex-shrink:0;}
.fl-live-when b{opacity:.35;font-weight:400;}

.fl-cd{position:relative;display:flex;gap:7px;margin-bottom:20px;}
.fl-cd-b{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;
  padding:11px 6px;border-radius:11px;
  background:rgba(0,0,0,.45);border:1px solid var(--ld);}
.fl-cd-b b{font-size:20px;font-weight:800;letter-spacing:-.03em;line-height:1;
  color:var(--gold-lit);font-variant-numeric:tabular-nums;}
.fl-cd-b i{font-style:normal;font-size:8.5px;font-weight:700;
  letter-spacing:.14em;text-transform:uppercase;color:var(--dim);}

.fl-live-note{position:relative;margin:13px 0 0;
  font-size:10.5px;line-height:1.65;color:var(--dim);text-align:center;}

/* ══════════ FOUNDER REEL ══════════ */
.fl-watch{position:relative;overflow:hidden;padding:clamp(52px,6.4vw,96px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.fl-glow{position:absolute;right:-8%;top:8%;width:540px;height:540px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.11),transparent 66%);filter:blur(76px);}
.fl-glow.left{right:auto;left:-10%;}

.fl-watch-in{display:grid;grid-template-columns:minmax(0,330px) minmax(0,1fr);
  gap:clamp(32px,5vw,80px);align-items:center;}

/* the reel: portrait, phone-shaped */
.fl-watch-vid{display:flex;justify-content:center;}
.fl-reel{position:relative;width:100%;max-width:330px;}
.fl-reel-glow{position:absolute;inset:-14% -22%;border-radius:50%;
  pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.22),transparent 64%);filter:blur(56px);}
.fl-reel-ring{position:absolute;inset:-14px;border-radius:34px;
  pointer-events:none;z-index:1;border:1px solid rgba(232,169,60,.22);}

.fl-reel-phone{position:relative;z-index:2;overflow:hidden;
  aspect-ratio:9/16;border-radius:26px;background:#0D0C12;
  border:1px solid var(--lg);
  box-shadow:0 50px 100px -40px rgba(0,0,0,.98),
             0 0 80px -34px rgba(232,169,60,.5),
             inset 0 1px 0 rgba(255,255,255,.06);}
.fl-reel-vid{width:100%;height:100%;display:block;object-fit:cover;
  background:#0D0C12;}

.fl-reel-cover{position:absolute;inset:0;z-index:3;
  display:block;width:100%;padding:0;border:0;cursor:pointer;
  background:none;overflow:hidden;}
.fl-reel-scrim{position:absolute;inset:0;pointer-events:none;
  background:
    radial-gradient(58% 42% at 50% 46%,transparent,rgba(8,8,11,.42)),
    linear-gradient(180deg,rgba(8,8,11,.5) 0%,transparent 26%,transparent 52%,rgba(8,8,11,.92) 100%);
  transition:background .4s;}
.fl-reel-cover:hover .fl-reel-scrim{
  background:
    radial-gradient(58% 42% at 50% 46%,transparent,rgba(8,8,11,.3)),
    linear-gradient(180deg,rgba(8,8,11,.42) 0%,transparent 28%,transparent 54%,rgba(8,8,11,.88) 100%);}

.fl-reel-tag{position:absolute;top:16px;left:16px;
  display:inline-flex;align-items:center;gap:8px;
  padding:6px 14px;border-radius:100px;
  background:rgba(10,9,13,.6);border:1px solid rgba(232,169,60,.4);
  backdrop-filter:blur(10px);
  font-size:9px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;
  color:var(--gold-lit);}
.fl-reel-tag i{width:5px;height:5px;border-radius:50%;background:var(--gold);
  box-shadow:0 0 8px 1px rgba(232,169,60,.8);}

.fl-reel-play{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);
  display:grid;place-items:center;
  width:clamp(66px,6vw,78px);height:clamp(66px,6vw,78px);border-radius:50%;
  background:linear-gradient(135deg,#FFD98A,#E8A93C 55%,#C08420);color:#1A1203;
  padding-left:5px;
  box-shadow:0 18px 44px -14px rgba(232,169,60,.95);
  transition:transform .34s var(--ez);
  animation:flPulse 2.6s ease-out infinite;}
@keyframes flPulse{
  0%{box-shadow:0 18px 44px -14px rgba(232,169,60,.95),0 0 0 0 rgba(232,169,60,.42);}
  70%{box-shadow:0 18px 44px -14px rgba(232,169,60,.95),0 0 0 26px rgba(232,169,60,0);}
  100%{box-shadow:0 18px 44px -14px rgba(232,169,60,.95),0 0 0 0 rgba(232,169,60,0);}}
.fl-reel-cover:hover .fl-reel-play{transform:translate(-50%,-50%) scale(1.09);}

.fl-reel-cap{position:absolute;left:20px;right:20px;bottom:22px;
  display:flex;flex-direction:column;gap:5px;text-align:left;}
.fl-reel-cap b{font-size:16px;font-weight:800;letter-spacing:-.02em;color:#FFF;}
.fl-reel-cap small{font-size:11.5px;line-height:1.5;color:rgba(238,235,228,.7);}

/* copy beside the reel */
.fl-watch-txt{min-width:0;}
.fl-watch-lead{margin:0 0 clamp(22px,2.6vw,30px);max-width:52ch;
  font-size:clamp(13.5px,1.05vw,15px);line-height:1.82;color:var(--mute);}

.fl-points{list-style:none;margin:0 0 clamp(22px,2.6vw,30px);padding:0;
  display:flex;flex-direction:column;gap:12px;}
.fl-points li{display:flex;gap:14px;align-items:flex-start;}
.fl-points-i{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;
  border-radius:12px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.22);color:var(--gold);}
.fl-points-t{display:flex;flex-direction:column;gap:4px;min-width:0;}
.fl-points-t b{font-size:14px;font-weight:700;letter-spacing:-.015em;color:#FFF;}
.fl-points-t small{font-size:12.5px;line-height:1.7;color:var(--mute);}

/* ── community card ── */
.fl-comm{display:flex;align-items:center;gap:clamp(14px,1.8vw,20px);flex-wrap:wrap;
  padding:clamp(18px,2.2vw,24px);border-radius:18px;
  background:linear-gradient(120deg,rgba(14,40,25,.6),rgba(12,11,16,.9));
  border:1px solid rgba(37,211,102,.26);}
.fl-comm-i{display:grid;place-items:center;width:48px;height:48px;flex-shrink:0;
  border-radius:14px;color:var(--wa);
  background:rgba(37,211,102,.12);border:1px solid rgba(37,211,102,.3);}
.fl-comm-t{flex:1;min-width:190px;display:flex;flex-direction:column;gap:5px;}
.fl-comm-t b{font-size:14.5px;font-weight:800;letter-spacing:-.02em;color:#FFF;}
.fl-comm-t small{font-size:11.5px;line-height:1.65;color:var(--mute);}

/* ══════════ SESSION FORMAT ══════════ */
.fl-fmt{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.fl-fmt-grid{position:relative;display:grid;grid-template-columns:repeat(4,1fr);
  gap:clamp(12px,1.4vw,18px);}
.fl-fmt-rail{position:absolute;top:44px;left:8%;right:8%;height:1px;z-index:0;
  background:linear-gradient(90deg,transparent,rgba(232,169,60,.35) 10%,rgba(232,169,60,.35) 90%,transparent);}
.fl-fmt-c{position:relative;z-index:2;padding:clamp(20px,2.2vw,26px);
  border-radius:15px;
  background:linear-gradient(158deg,rgba(21,20,26,.92),rgba(12,11,15,.95));
  border:1px solid var(--ld);
  transition:transform .38s var(--ez),border-color .38s,box-shadow .38s;}
.fl-fmt-c:hover{transform:translateY(-6px);border-color:rgba(232,169,60,.45);
  box-shadow:0 26px 52px -26px rgba(232,169,60,.5);}
.fl-fmt-top{display:flex;align-items:center;justify-content:space-between;
  gap:10px;margin-bottom:14px;}
.fl-fmt-i{display:grid;place-items:center;width:46px;height:46px;flex-shrink:0;
  border-radius:13px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.22);color:var(--gold);
  transition:background .36s,color .36s,transform .36s;}
.fl-fmt-c:hover .fl-fmt-i{background:var(--gold);color:#1A1203;
  transform:rotate(-6deg) scale(1.06);}
.fl-fmt-min{padding:4px 10px;border-radius:6px;
  background:rgba(255,255,255,.05);border:1px solid var(--ld);
  font-size:9.5px;font-weight:700;letter-spacing:.06em;color:var(--dim);}
.fl-fmt-n{display:block;margin-bottom:8px;
  font-size:10px;font-weight:800;letter-spacing:.2em;color:var(--gold-dim);}
.fl-fmt-c h3{margin:0 0 9px;font-size:15px;font-weight:700;
  letter-spacing:-.02em;color:#FFF;}
.fl-fmt-c p{margin:0;font-size:12.5px;line-height:1.74;color:var(--mute);}

/* ══════════ FREE RESOURCES ══════════ */
.fl-res{position:relative;overflow:hidden;padding:clamp(48px,6vw,88px) 0;
  background:linear-gradient(180deg,#0B0A0E,#08080B);}
.fl-res-grid{display:grid;grid-template-columns:repeat(2,1fr);
  gap:clamp(12px,1.5vw,18px);max-width:1000px;margin:0 auto;}
.fl-res-c{position:relative;overflow:hidden;
  display:flex;align-items:center;gap:16px;
  padding:clamp(18px,2vw,24px);border-radius:16px;
  background:linear-gradient(158deg,rgba(21,20,26,.92),rgba(12,11,15,.95));
  border:1px solid var(--ld);
  transition:transform .34s var(--ez),border-color .34s,box-shadow .34s;}
.fl-res-c::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;
  background:linear-gradient(180deg,var(--gold-lit),var(--gold-dim));
  transform:scaleY(0);transform-origin:top;transition:transform .4s var(--ez);}
.fl-res-c:hover{transform:translateY(-4px);border-color:rgba(232,169,60,.45);
  box-shadow:0 24px 48px -24px rgba(232,169,60,.45);}
.fl-res-c:hover::before{transform:scaleY(1);}
.fl-res-i{display:grid;place-items:center;width:48px;height:48px;flex-shrink:0;
  border-radius:14px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.22);color:var(--gold);
  transition:background .34s,color .34s,transform .34s;}
.fl-res-c:hover .fl-res-i{background:var(--gold);color:#1A1203;
  transform:rotate(-6deg) scale(1.05);}
.fl-res-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;}
.fl-res-t b{font-size:14.5px;font-weight:700;letter-spacing:-.02em;color:#FFF;}
.fl-res-t small{font-size:12px;line-height:1.68;color:var(--mute);}
.fl-res-t em{font-style:normal;margin-top:3px;
  font-size:9.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;
  color:var(--gold-dim);}
.fl-res-dl{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;
  border-radius:12px;background:rgba(255,255,255,.04);
  border:1px solid var(--ld);color:var(--gold-lit);
  transition:background .3s,border-color .3s,transform .3s,color .3s;}
.fl-res-c:hover .fl-res-dl{background:rgba(232,169,60,.14);
  border-color:rgba(232,169,60,.4);transform:translateY(3px);}
.fl-res-note{max-width:640px;margin:clamp(20px,2.4vw,28px) auto 0;text-align:center;
  font-size:11.5px;line-height:1.75;color:var(--dim);}

/* ══════════ TOPICS ══════════ */
.fl-top{position:relative;overflow:hidden;padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.fl-top-grid{display:grid;grid-template-columns:.85fr 1.15fr;
  gap:clamp(28px,4vw,60px);align-items:start;}

.fl-pillars{display:flex;flex-wrap:wrap;gap:8px;}
.fl-pillar{display:inline-flex;align-items:center;gap:8px;
  padding:9px 15px;border-radius:9px;
  background:rgba(232,169,60,.07);border:1px solid rgba(232,169,60,.2);
  font-size:11.5px;font-weight:600;color:#C8C3BB;
  transition:border-color .28s,background .28s,color .28s,transform .28s;}
.fl-pillar svg{color:var(--gold);flex-shrink:0;}
.fl-pillar:hover{border-color:rgba(232,169,60,.5);background:rgba(232,169,60,.12);
  color:#FFF;transform:translateY(-2px);}

.fl-topics{display:flex;flex-direction:column;gap:9px;}
.fl-topic{overflow:hidden;border-radius:14px;
  background:linear-gradient(158deg,rgba(21,20,26,.9),rgba(12,11,15,.94));
  border:1px solid var(--ld);transition:border-color .32s,background .32s;}
.fl-topic.on{border-color:rgba(232,169,60,.42);background:rgba(232,169,60,.045);}
.fl-topic-q{display:flex;align-items:center;gap:14px;width:100%;
  padding:16px 18px;background:none;border:0;cursor:pointer;text-align:left;
  font-family:var(--fh);color:var(--paper);}
.fl-topic-i{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;
  border-radius:11px;background:rgba(232,169,60,.12);color:var(--gold);
  transition:background .3s,color .3s;}
.fl-topic.on .fl-topic-i{background:var(--gold);color:#1A1203;}
.fl-topic-t{flex:1;min-width:0;font-size:14px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.fl-topic-q>svg{flex-shrink:0;color:var(--gold-dim);
  transition:transform .38s var(--ez);}
.fl-topic.on .fl-topic-q>svg{transform:rotate(180deg);}
.fl-topic-a{display:grid;grid-template-rows:0fr;
  transition:grid-template-rows .42s var(--ez);}
.fl-topic.on .fl-topic-a{grid-template-rows:1fr;}
.fl-topic-a>div{overflow:hidden;}
.fl-topic-a ul{list-style:none;margin:0;padding:0 18px 18px 72px;
  display:flex;flex-direction:column;gap:9px;}
.fl-topic-a li{display:flex;align-items:center;gap:10px;
  font-size:12.5px;color:#B4B0A8;}
.fl-topic-a li svg{flex-shrink:0;color:var(--gold);}

/* ══════════ WHO IT'S FOR ══════════ */
.fl-who{padding:clamp(48px,6vw,88px) 0;
  background:linear-gradient(180deg,#0B0A0E,#08080B);}
.fl-who-grid{display:grid;grid-template-columns:repeat(3,1fr);
  gap:clamp(12px,1.5vw,18px);}
.fl-who-c{padding:clamp(20px,2.2vw,26px);border-radius:15px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);
  transition:border-color .34s,background .34s,transform .34s var(--ez);}
.fl-who-c:hover{border-color:rgba(232,169,60,.42);background:rgba(232,169,60,.05);
  transform:translateY(-4px);}
.fl-who-i{display:grid;place-items:center;width:42px;height:42px;margin-bottom:14px;
  border-radius:12px;background:rgba(232,169,60,.12);color:var(--gold);}
.fl-who-c h3{margin:0 0 8px;font-size:14.5px;font-weight:700;
  letter-spacing:-.02em;color:#FFF;}
.fl-who-c p{margin:0;font-size:12.5px;line-height:1.72;color:var(--mute);}

.fl-bring{display:grid;grid-template-columns:auto 1fr;
  gap:clamp(20px,3vw,44px);align-items:center;
  margin-top:clamp(16px,2vw,24px);padding:clamp(20px,2.4vw,28px);
  border-radius:16px;
  background:linear-gradient(120deg,rgba(36,29,15,.6),rgba(13,12,16,.88));
  border:1px solid var(--lg);}
.fl-bring-l{display:flex;align-items:center;gap:14px;}
.fl-bring-i{display:grid;place-items:center;width:46px;height:46px;flex-shrink:0;
  border-radius:13px;background:rgba(232,169,60,.14);
  border:1px solid rgba(232,169,60,.26);color:var(--gold);}
.fl-bring-l b{display:block;font-size:15px;font-weight:800;
  letter-spacing:-.02em;color:#FFF;}
.fl-bring-l small{display:block;margin-top:3px;font-size:11.5px;color:var(--dim);}
.fl-bring ul{list-style:none;margin:0;padding:0;
  display:grid;grid-template-columns:1fr 1fr;gap:10px 22px;}
.fl-bring li{display:flex;align-items:center;gap:10px;
  font-size:12.5px;line-height:1.5;color:#B4B0A8;}
.fl-bring li svg{flex-shrink:0;color:var(--gold);}

/* ══════════ WHAT IT'S NOT ══════════ */
.fl-nope{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.fl-nope-grid{display:grid;grid-template-columns:.85fr 1.15fr;
  gap:clamp(28px,4vw,60px);align-items:start;}
.fl-nope-list{list-style:none;margin:0;padding:0;
  display:flex;flex-direction:column;gap:11px;}
.fl-nope-list li{display:flex;gap:14px;padding:18px 20px;border-radius:14px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);
  transition:border-color .32s,transform .32s;}
.fl-nope-list li:hover{border-color:rgba(232,169,60,.4);transform:translateX(4px);}
.fl-nope-i{display:grid;place-items:center;width:34px;height:34px;flex-shrink:0;
  border-radius:10px;background:rgba(232,169,60,.13);color:var(--gold-dim);}
.fl-nope-list b{display:block;margin-bottom:6px;font-size:14px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.fl-nope-list p{margin:0;font-size:12.5px;line-height:1.74;color:var(--mute);}

/* ══════════ QUOTE ══════════ */
.fl-quote-sec{padding:clamp(40px,5vw,72px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.fl-quote{position:relative;max-width:780px;margin:0 auto;
  padding:clamp(28px,3.2vw,40px);border-radius:18px;text-align:center;
  background:linear-gradient(120deg,rgba(36,29,15,.6),rgba(13,12,16,.88));
  border:1px solid var(--lg);}
.fl-quote-i{position:absolute;top:-17px;left:50%;transform:translateX(-50%);
  display:grid;place-items:center;width:36px;height:36px;border-radius:50%;
  background:#0A090D;border:1px solid rgba(232,169,60,.42);color:var(--gold);}
.fl-quote blockquote{margin:0 0 18px;font-size:clamp(14px,1.35vw,17px);
  font-style:italic;line-height:1.78;color:#DCD7CE;text-wrap:balance;}
.fl-quote figcaption{display:flex;flex-direction:column;gap:4px;}
.fl-quote figcaption b{font-size:13px;font-weight:800;letter-spacing:-.01em;color:#FFF;}
.fl-quote figcaption span{font-size:10px;font-weight:700;letter-spacing:.2em;
  text-transform:uppercase;color:var(--gold-dim);}

/* ══════════ FAQ ══════════ */
.fl-faq{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.fl-faq-grid{display:grid;grid-template-columns:.9fr 1.1fr;
  gap:clamp(28px,4vw,64px);align-items:start;}
.fl-faqs{border-top:1px solid var(--ld);}
.fl-faq-i{border-bottom:1px solid var(--ld);}
.fl-faq-q{display:flex;align-items:center;justify-content:space-between;gap:16px;
  width:100%;padding:17px 2px;background:none;border:0;cursor:pointer;text-align:left;
  font-family:var(--fh);font-size:13.5px;font-weight:700;letter-spacing:-.01em;
  color:var(--paper);transition:color .28s;}
.fl-faq-q:hover,.fl-faq-i.on .fl-faq-q{color:var(--gold);}
.fl-faq-q svg{flex-shrink:0;color:var(--gold-dim);transition:transform .38s var(--ez);}
.fl-faq-i.on .fl-faq-q svg{transform:rotate(180deg);}
.fl-faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .42s var(--ez);}
.fl-faq-i.on .fl-faq-a{grid-template-rows:1fr;}
.fl-faq-a>div{overflow:hidden;}
.fl-faq-a p{margin:0;padding:0 30px 18px 2px;font-size:13px;line-height:1.82;color:var(--mute);}

/* ══════════ CLOSING ══════════ */
.fl-close{position:relative;overflow:hidden;
  padding:clamp(44px,5vw,72px) 0 clamp(50px,6vw,88px);
  background:radial-gradient(820px 380px at 50% 0%,rgba(232,169,60,.14),transparent 66%),var(--void);}
.fl-cta{display:flex;align-items:center;justify-content:space-between;
  gap:clamp(20px,3vw,44px);flex-wrap:wrap;
  padding:clamp(24px,2.8vw,36px);border-radius:18px;
  background:linear-gradient(120deg,rgba(36,29,15,.72),rgba(13,12,16,.9));
  border:1px solid var(--lg);}
.fl-cta-t{flex:1;min-width:260px;}
.fl-cta-t h2{margin:0 0 10px;}
.fl-cta-t p{margin:0;font-size:13px;line-height:1.72;color:var(--mute);max-width:44ch;}
.fl-cta-acts{display:flex;gap:11px;flex-wrap:wrap;flex-shrink:0;}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:1080px){
  .fl-hero-in{grid-template-columns:1fr;gap:32px;}
  .fl-hero-card{max-width:460px;}
  .fl-watch-in{grid-template-columns:1fr;gap:34px;}
  .fl-watch-txt{order:-1;}
  .fl-fmt-grid{grid-template-columns:repeat(2,1fr);}
  .fl-fmt-rail{display:none;}
  .fl-top-grid,.fl-nope-grid,.fl-faq-grid{grid-template-columns:1fr;gap:32px;}
  .fl-who-grid{grid-template-columns:1fr;}
  .fl-bring{grid-template-columns:1fr;gap:20px;}
}
@media (max-width:680px){
  .fl-hero{background-position:60% center;}
  .fl-fmt-grid,.fl-res-grid{grid-template-columns:1fr;}
  .fl-acts{flex-direction:column;}
  .fl-acts .fl-btn{width:100%;}
  .fl-hero-card{max-width:none;}
  .fl-cd-b b{font-size:17px;}
  .fl-reel{max-width:290px;}
  .fl-reel-ring{display:none;}
  .fl-reel-phone{border-radius:20px;}
  .fl-comm{flex-direction:column;align-items:flex-start;}
  .fl-comm .fl-btn{width:100%;}
  .fl-res-c{align-items:flex-start;}
  .fl-res-dl{display:none;}
  .fl-bring ul{grid-template-columns:1fr;}
  .fl-topic-a ul{padding-left:20px;}
  .fl-quote{text-align:left;padding:26px 20px;}
  .fl-quote-i{left:24px;transform:none;}
  .fl-cta-acts{width:100%;}
  .fl-cta-acts .fl-btn{width:100%;}
}
@media (prefers-reduced-motion:reduce){
  [data-rv]{opacity:1;transform:none;}
  .fl *{transition-duration:.01ms !important;animation:none !important;}
}
`;
