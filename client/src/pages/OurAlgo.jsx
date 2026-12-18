import { useEffect, useRef, useState } from "react";

/* TODO: real price and cycle */
const PRICE = "$99";
const CYCLE = "per month";

/* TODO: real minimum balance recommendation */
const MIN_BALANCE = "$99";

/* TODO: real number — digits only, country code first */
const WHATSAPP = "+919660082686";
const WA_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent("Hi, I'd like to start the 7-day algo trial.")}`;

/* paste your Apps Script deployment URL here */
const TRIAL_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || "";

const I = {
  arrow: "M5 12h13M12 5l7 7-7 7",
  down: "M12 4v13M6 12l6 6 6-6",
  radar:
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 12l6.4-6.4",
  bolt: "M13 2L4.5 13.5H11l-1 8.5L18.5 10.5H12z",
  shield: "M12 22s8-3.5 8-10V5.5L12 2 4 5.5V12c0 6.5 8 10 8 10zM9 12l2 2 4-4",
  exit: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
  chip: "M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2M6 6h12v12H6zM10 10h4v4h-4z",
  check: "M20 6L9 17l-5-5",
  ban: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8",
  chev: "M6 9l6 6 6-6",
  alert:
    "M12 9.2v4.4M12 17.2h.01M10.3 3.9L2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  mail: "M3 5h18v14H3zM3 7l9 6.5L21 7",
  phone:
    "M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L17 13l4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3.5 5.2 2 2 0 0 1 5.5 3z",
  key: "M15 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM11.5 12.5L3 21v2h3v-2h2v-2h2l1.5-1.5",
  monitor: "M3 4h18v12H3zM8 20h8M12 16v4",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9",
  lock: "M6 10h12v10H6zM9 10V7a3 3 0 0 1 6 0v3",
  eye: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  server: "M3 4h18v6H3zM3 14h18v6H3zM7 7h.01M7 17h.01",
  play: "M8 5.5v13l11-6.5z",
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

/* ── terminal script: illustration only, no claims ── */
const RUN = [
  {
    ph: 0,
    t: 380,
    line: "Scanning EURUSD · M15 · momentum filter",
    tone: "dim",
  },
  {
    ph: 0,
    t: 620,
    line: "Scanning XAUUSD · M15 · volatility filter",
    tone: "dim",
  },
  { ph: 0, t: 620, line: "Scanning NAS100 · H1 · price action", tone: "dim" },
  { ph: 1, t: 700, line: "EURUSD — momentum filter passed", tone: "ok" },
  { ph: 1, t: 520, line: "EURUSD — volatility within range", tone: "ok" },
  { ph: 1, t: 520, line: "Entry conditions met", tone: "gold" },
  { ph: 2, t: 700, line: "BUY 0.10 EURUSD @ 1.0842", tone: "gold" },
  { ph: 2, t: 480, line: "Stop loss set · 1.0824", tone: "dim" },
  { ph: 2, t: 480, line: "Take profit set · 1.0886", tone: "dim" },
  { ph: 3, t: 900, line: "Position moving in favour", tone: "ok" },
  { ph: 3, t: 620, line: "Trailing stop → 1.0851", tone: "ok" },
  { ph: 3, t: 620, line: "Trailing stop → 1.0863", tone: "ok" },
  {
    ph: 4,
    t: 800,
    line: "Take profit reached — position closed",
    tone: "gold",
  },
  { ph: 4, t: 1600, line: "Resuming scan…", tone: "dim" },
];

const PHASES = [
  { k: "Scanning", icon: I.radar },
  { k: "Signal", icon: I.bolt },
  { k: "Entry", icon: I.chip },
  { k: "Managing", icon: I.shield },
  { k: "Closed", icon: I.exit },
];

function Terminal() {
  const [step, setStep] = useState(0);
  const [log, setLog] = useState([]);
  const box = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLog(RUN.map((r, i) => ({ ...r, id: i })));
      setStep(RUN.length - 1);
      return;
    }
    const cur = RUN[step % RUN.length];
    const id = setTimeout(() => {
      setLog((l) => {
        const next = [...l, { ...cur, id: step }];
        return next.slice(-9);
      });
      setStep((s) => (s + 1) % RUN.length);
    }, cur.t);
    return () => clearTimeout(id);
  }, [step]);

  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [log]);

  const phase = RUN[step % RUN.length].ph;
  const live = phase >= 2 && phase <= 3;

  return (
    <div className="al-term">
      <div className="al-term-bar">
        <span className="al-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="al-term-t">MetaTrader 5 — Expert Advisor</span>
        <span className="al-term-live">
          <i />
          Running
        </span>
      </div>

      <div className="al-phases">
        {PHASES.map((p, i) => (
          <span
            className={
              "al-phase" +
              (i === phase ? " on" : "") +
              (i < phase ? " done" : "")
            }
            key={p.k}
          >
            <Ico d={p.icon} size={13} sw={2} />
            {p.k}
          </span>
        ))}
      </div>

      <div className="al-log" ref={box}>
        {log.map((l) => (
          <p className={"al-line " + l.tone} key={l.id}>
            <span className="al-caret" aria-hidden="true">
              ›
            </span>
            {l.line}
          </p>
        ))}
        <p className="al-line cursor" aria-hidden="true">
          <span className="al-caret">›</span>
          <i />
        </p>
      </div>

      <div className={"al-pos" + (live ? " on" : "")}>
        <span className="al-pos-l">
          <b>EURUSD</b>
          <small>BUY · 0.10</small>
        </span>
        <span className="al-pos-m">
          <i>Entry</i>1.0842
        </span>
        <span className="al-pos-m">
          <i>SL</i>1.0824
        </span>
        <span className="al-pos-m">
          <i>TP</i>1.0886
        </span>
      </div>

      <p className="al-term-note">
        Illustration of the trade lifecycle. Not live data, and not a record of
        past trades.
      </p>
    </div>
  );
}

const LIFECYCLE = [
  {
    n: "01",
    icon: I.radar,
    t: "Market Scanning",
    d: "Continuously monitors EUR/USD, Gold, WTI Crude and NASDAQ 100 across multiple timeframes, identifying entry conditions from price action, momentum and volatility filters.",
  },
  {
    n: "02",
    icon: I.bolt,
    t: "Automated Entry",
    d: "When entry conditions are met the EA opens the trade at the optimal price — no delay, no hesitation, no emotion. Entries are calculated to the pip.",
  },
  {
    n: "03",
    icon: I.shield,
    t: "Built-in Risk Management",
    d: "Every trade is placed with a stop loss. The algo manages take profit levels and can trail the stop to lock in gains as a trade moves in your favour.",
  },
  {
    n: "04",
    icon: I.exit,
    t: "Automatic Exit",
    d: "Trades close at take profit, stop loss, or when exit conditions trigger. You never need to close a position by hand.",
  },
];

const MARKETS = [
  {
    sym: "EUR/USD",
    tag: "Forex",
    d: "The most liquid pair on the market. Tight spreads, deep book, cleanest reaction to momentum filters.",
    tf: "M15 · H1",
  },
  {
    sym: "XAU/USD",
    tag: "Metals",
    d: "Gold. Strong trending behaviour and reliable volatility, especially around the London and New York opens.",
    tf: "M15 · H1",
  },
  {
    sym: "WTI Crude",
    tag: "Energy",
    d: "Oil moves on a rhythm of its own. Wider stops, fewer signals, but clear structure when conditions align.",
    tf: "H1 · H4",
  },
  {
    sym: "NASDAQ 100",
    tag: "Indices",
    d: "Index CFD with pronounced momentum during the US session. Filters tighten here to avoid the open's noise.",
    tf: "H1",
  },
];

const STEPS = [
  {
    n: "01",
    icon: I.key,
    t: "Subscribe & Trial",
    d: "Start the 7-day free trial with your email and mobile number. No payment needed upfront.",
    tone: "Same day",
  },
  {
    n: "02",
    icon: I.mail,
    t: "Receive the EA File",
    d: "We send the Expert Advisor (.ex5) and a full written setup guide by email and WhatsApp.",
    tone: "Within hours",
  },
  {
    n: "03",
    icon: I.monitor,
    t: "Install on MT5",
    d: "Drag the EA into your MT5 platform, attach it to your charts, and set your lot size.",
    tone: "About 15 min",
  },
  {
    n: "04",
    icon: I.chip,
    t: "Algo Trades for You",
    d: "It scans markets, opens trades, manages positions and closes them — inside your own account.",
    tone: "Ongoing",
  },
];

const SPECS = [
  {
    icon: I.monitor,
    k: "Platform",
    v: "MetaTrader 5 only",
    d: "Not compatible with MT4 or other terminals.",
  },
  {
    icon: I.server,
    k: "Hosting",
    v: "VPS recommended",
    d: "The EA only trades while MT5 is running and connected.",
  },
  {
    icon: I.chip,
    k: "Account balance",
    v: MIN_BALANCE,
    d: "Suggested minimum so position sizing has room to work.",
  },
  {
    icon: I.lock,
    k: "Licence",
    v: "Per account number",
    d: "Issued by us and tied to the MT5 account you nominate.",
  },
];

const NOPE = [
  {
    t: "No martingale",
    d: "Losses are never doubled down on. A losing trade closes at its stop and the next signal is judged on its own.",
  },
  {
    t: "No grid stacking",
    d: "It doesn't layer positions into a drawdown hoping the market turns. One signal, one position.",
  },
  {
    t: "No guaranteed returns",
    d: "Nobody can honestly promise a monthly percentage. Results depend on market conditions and your own settings.",
  },
  {
    t: "No hidden logic",
    d: "Every rule the algo follows is a rule taught in class. If you can't explain a decision it made, ask and we'll walk you through it.",
  },
];

const FAQ = [
  {
    q: "Do I need to know how to code?",
    a: "No. The EA arrives as a compiled .ex5 file. You drag it into MT5, attach it to a chart and set your lot size. The written guide covers every click, and support will walk you through it if you get stuck.",
  },
  {
    q: "Does my money leave my account?",
    a: "Never. The EA runs inside your own MT5 terminal, on your own broker account. We never take deposits, never have withdrawal access, and never trade on your behalf.",
  },
  {
    q: "What happens when the trial ends?",
    a: "The licence stops on day seven. Open positions are unaffected — you keep control of them in MT5 — but the EA stops opening new ones until you subscribe.",
  },
  {
    q: "Can I use my existing broker?",
    a: "In most cases yes, as long as they offer MT5 and the four instruments. Spreads and execution do vary between brokers, which affects results, so tell us who you're with and we'll flag anything worth knowing.",
  },
  {
    q: "Do I have to leave my computer on?",
    a: "MT5 has to be running and connected for the EA to trade. Most people use a VPS so it runs continuously without their own machine being on.",
  },
  {
    q: "Can I change the settings?",
    a: "Yes — lot size and risk per trade are yours to set. The entry and exit logic isn't adjustable, because that's the tested part and changing it changes the system.",
  },
  {
    q: "Why don't you publish performance figures?",
    a: "Because published figures from an unverified source tell you nothing, and past results don't predict future ones. We'd rather you trial it on a demo account and judge the behaviour yourself.",
  },
];

export default function OurAlgo() {
  const root = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [trial, setTrial] = useState({ email: "", phone: "" });
  const [state, setState] = useState("idle");
  const [err, setErr] = useState("");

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

  const startTrial = async () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trial.email.trim())) {
      setErr("Enter a valid email address");
      return;
    }
    if (trial.phone.replace(/\D/g, "").length < 7) {
      setErr("Enter a valid mobile number");
      return;
    }
    setErr("");
    setState("sending");
    try {
      if (TRIAL_ENDPOINT) {
        await fetch(TRIAL_ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          body: new URLSearchParams({ ...trial, source: "algo-trial" }),
        });
      }
      setState("done");
    } catch {
      setState("idle");
      setErr("Something went wrong. Try again or message us on WhatsApp.");
    }
  };

  return (
    <div className="al" ref={root}>
      <style>{CSS}</style>

      {/* ═══════════ HERO ═══════════ */}
      <section className="al-hero">
        <span className="al-glow" aria-hidden="true" />
        <span className="al-grid" aria-hidden="true" />

        <div className="al-wrap al-hero-in">
          <div className="al-hero-txt">
            <span className="al-kick">
              <i aria-hidden="true" />
              MetaTrader 5 Expert Advisor
            </span>
            <h1>
              The rules we teach,
              <br />
              <em>running while you sleep.</em>
            </h1>
            <p>
              Our algo automates the same framework taught in class — scanning
              four instruments, entering on defined conditions, managing risk on
              every position and closing without you touching the platform.
            </p>

            <div className="al-hero-acts">
              <a href="#al-trial" className="al-btn gold">
                Start 7-day free trial <Ico d={I.arrow} size={15} />
              </a>
              <a href="#al-how" className="al-btn line">
                See how it works <Ico d={I.down} size={15} />
              </a>
            </div>

            <div className="al-hero-facts">
              <span>
                <Ico d={I.check} size={13} sw={2.4} />
                No card upfront
              </span>
              <span>
                <Ico d={I.check} size={13} sw={2.4} />
                Your account, your funds
              </span>
              <span>
                <Ico d={I.check} size={13} sw={2.4} />
                Cancel anytime
              </span>
            </div>
          </div>

          <div className="al-hero-term" data-rv>
            <Terminal />
          </div>
        </div>
      </section>

      {/* ═══════════ LIFECYCLE ═══════════ */}
      <section className="al-life" id="al-how">
        <div className="al-wrap">
          <header className="al-head center" data-rv>
            <span className="al-sep">
              <i aria-hidden="true" />
              The trade lifecycle
              <i aria-hidden="true" />
            </span>
            <h2>
              Four stages, <em>every single trade</em>
            </h2>
            <p>
              Nothing improvised, nothing discretionary. The same sequence runs
              on every signal the algo takes.
            </p>
          </header>

          <div className="al-life-grid">
            <span className="al-life-rail" aria-hidden="true" />
            {LIFECYCLE.map((s, i) => (
              <article
                className="al-life-c"
                key={s.n}
                data-rv
                style={{ transitionDelay: `${i * 110}ms` }}
              >
                <span className="al-life-top">
                  <span className="al-life-i">
                    <Ico d={s.icon} size={22} />
                  </span>
                  <b>{s.n}</b>
                </span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ INSTRUMENTS ═══════════ */}
      <section className="al-mkt">
        <div className="al-wrap">
          <header className="al-head" data-rv>
            <span className="al-sep left">
              <i aria-hidden="true" />
              What it trades
            </span>
            <h2>
              Four instruments, <em>chosen deliberately</em>
            </h2>
            <p>
              Not a scattergun across fifty symbols. Four markets with the
              liquidity and behaviour the strategy was built around.
            </p>
          </header>

          <div className="al-mkt-grid">
            {MARKETS.map((m, i) => (
              <article
                className="al-mkt-c"
                key={m.sym}
                data-rv
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <span className="al-mkt-top">
                  <b>{m.sym}</b>
                  <span className="al-mkt-tag">{m.tag}</span>
                </span>
                <p>{m.d}</p>
                <span className="al-mkt-tf">
                  <Ico d={I.clock} size={12} sw={2} />
                  {m.tf}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SETUP ═══════════ */}
      <section className="al-setup">
        <div className="al-wrap">
          <header className="al-head center" data-rv>
            <span className="al-sep">
              <i aria-hidden="true" />
              Getting started
              <i aria-hidden="true" />
            </span>
            <h2>
              From subscription to live trading <em>in under an hour</em>
            </h2>
            <p>
              Once you subscribe we send the EA file and a step-by-step setup
              guide. No coding. No broker changes. Install and go.
            </p>
          </header>

          <div className="al-steps">
            {STEPS.map((s, i) => (
              <article
                className="al-step"
                key={s.n}
                data-rv
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <span className="al-step-n">Step {s.n}</span>
                <span className="al-step-i">
                  <Ico d={s.icon} size={21} />
                </span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                <span className="al-step-time">
                  <Ico d={I.clock} size={11} sw={2.2} />
                  {s.tone}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SPECS + NOPE ═══════════ */}
      <section className="al-spec">
        <div className="al-wrap al-spec-grid">
          <div data-rv>
            <span className="al-sep left">
              <i aria-hidden="true" />
              What you'll need
            </span>
            <h2>Requirements</h2>
            <ul className="al-specs">
              {SPECS.map((s) => (
                <li key={s.k}>
                  <span className="al-spec-i">
                    <Ico d={s.icon} size={17} />
                  </span>
                  <span className="al-spec-t">
                    <i>{s.k}</i>
                    <b>{s.v}</b>
                    <small>{s.d}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div data-rv style={{ transitionDelay: "90ms" }}>
            <span className="al-sep left">
              <i aria-hidden="true" />
              Worth saying plainly
            </span>
            <h2>
              What it <em>doesn't</em> do
            </h2>
            <ul className="al-nope">
              {NOPE.map((n) => (
                <li key={n.t}>
                  <span className="al-nope-i">
                    <Ico d={I.ban} size={15} />
                  </span>
                  <span>
                    <b>{n.t}</b>
                    <small>{n.d}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ═══════════ TRIAL ═══════════ */}
      <section className="al-trial" id="al-trial">
        <span className="al-trial-glow" aria-hidden="true" />
        <div className="al-wrap al-trial-in" data-rv>
          <div className="al-trial-l">
            <span className="al-sep left">
              <i aria-hidden="true" />
              Start free
            </span>
            <h2>
              Seven days, <em>no card</em>
            </h2>
            <p>
              Run it on a demo account first if you'd rather. The licence is
              issued to the MT5 account number you give us, and stops
              automatically on day seven — nothing to cancel.
            </p>

            <div className="al-price">
              {/* TODO: real price and billing cycle */}
              <span className="al-price-v">{PRICE}</span>
              <span className="al-price-c">
                {CYCLE}
                <small>after the trial</small>
              </span>
            </div>

            <ul className="al-price-list">
              <li>
                <Ico d={I.check} size={14} sw={2.4} />
                EA file plus written setup guide
              </li>
              <li>
                <Ico d={I.check} size={14} sw={2.4} />
                Licence for one MT5 account
              </li>
              <li>
                <Ico d={I.check} size={14} sw={2.4} />
                WhatsApp support during setup
              </li>
              <li>
                <Ico d={I.check} size={14} sw={2.4} />
                Cancel any time, no lock-in
              </li>
            </ul>
          </div>

          <div className="al-trial-card">
            {state === "done" ? (
              <div className="al-done">
                <span className="al-done-i">
                  <Ico d={I.check} size={28} sw={2.4} />
                </span>
                <h3>Request received</h3>
                <p>
                  We'll issue your licence and send the EA file with the setup
                  guide shortly. Check your email and WhatsApp.
                </p>
                <a
                  className="al-btn wa full"
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Message us on WhatsApp
                </a>
              </div>
            ) : (
              <>
                <div className="al-trial-head">
                  <span className="al-trial-tag">
                    <i aria-hidden="true" />7 days free
                  </span>
                  <h3>Start your trial</h3>
                  <p>
                    We issue the licence manually, so give us a few hours during
                    working days.
                  </p>
                </div>

                <label className="al-f">
                  <span>
                    Email address <i>*</i>
                  </span>
                  <span className="al-in">
                    <Ico d={I.mail} size={16} />
                    <input
                      type="email"
                      value={trial.email}
                      placeholder="name@email.com"
                      onChange={(e) => {
                        setTrial({ ...trial, email: e.target.value });
                        setErr("");
                      }}
                    />
                  </span>
                </label>

                <label className="al-f">
                  <span>
                    Mobile / WhatsApp <i>*</i>
                  </span>
                  <span className="al-in">
                    <Ico d={I.phone} size={16} />
                    <input
                      type="tel"
                      value={trial.phone}
                      placeholder="+971 00 000 0000"
                      onChange={(e) => {
                        setTrial({ ...trial, phone: e.target.value });
                        setErr("");
                      }}
                      onKeyDown={(e) => e.key === "Enter" && startTrial()}
                    />
                  </span>
                </label>

                {err && <p className="al-err">{err}</p>}

                <button
                  type="button"
                  className="al-btn gold full"
                  onClick={startTrial}
                  disabled={state === "sending"}
                >
                  {state === "sending" ? "Sending…" : "Start free trial"}
                  <Ico d={I.arrow} size={15} />
                </button>

                <p className="al-safe">
                  <Ico d={I.lock} size={12} sw={2} />
                  No payment details needed. We never share your information.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section className="al-faq">
        <div className="al-wrap al-faq-grid">
          <div data-rv>
            <span className="al-sep left">
              <i aria-hidden="true" />
              Before you install
            </span>
            <h2>
              Questions people <em>actually ask</em>
            </h2>
            <p className="al-faq-lead">
              If yours isn't here, message us and you'll get a straight answer —
              including the ones we can't promise.
            </p>
            <a
              className="al-btn wa"
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask on WhatsApp <Ico d={I.arrow} size={15} />
            </a>
          </div>

          <div className="al-faqs" data-rv style={{ transitionDelay: "80ms" }}>
            {FAQ.map((f, i) => (
              <div
                className={"al-faq-i" + (openFaq === i ? " on" : "")}
                key={f.q}
              >
                <button
                  type="button"
                  className="al-faq-q"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <Ico d={I.chev} size={17} />
                </button>
                <div className="al-faq-a">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ DISCLOSURE ═══════════ */}
      <section className="al-close">
        <div className="al-wrap">
          <div className="al-cta" data-rv>
            <span className="al-cta-i">
              <Ico d={I.chip} size={24} />
            </span>
            <div className="al-cta-t">
              <b>Try it on a demo account first.</b>
              <small>
                Seven days is long enough to watch how it behaves before a
                single pound of your own is at risk.
              </small>
            </div>
            <a href="#al-trial" className="al-btn gold">
              Start the trial <Ico d={I.arrow} size={15} />
            </a>
          </div>

          <aside className="al-risk" data-rv>
            <span className="al-risk-i">
              <Ico d={I.alert} size={18} />
            </span>
            <div>
              <strong>Risk disclosure</strong>
              {/* TODO: have this reviewed by your compliance adviser before launch */}
              <p>
                Automated trading does not remove risk. Trading foreign
                exchange, CFDs and other leveraged instruments carries a high
                level of risk and can result in the loss of more than your
                initial deposit. This Expert Advisor is a tool that executes
                predefined rules inside your own account — it is not investment
                advice, not a managed service, and no outcome is promised or
                implied. Results depend on market conditions, your broker's
                spreads and execution, and the settings you choose. Past
                behaviour of any strategy does not indicate future results. Only
                trade with money you can afford to lose, and seek independent
                advice if you are unsure. Availability may be restricted in some
                jurisdictions.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

const CSS = `
.al{
  --gold:#E8A93C;--gold-dim:#C98F26;--gold-lit:#FFD98A;
  --void:#08080B;--void-2:#0E0E14;--card:#13121A;
  --paper:#EEEBE4;--mute:#8E8A82;--dim:#66635D;
  --wa:#25D366;--wa-2:#1DA851;
  --up:#4CC98A;--bad:#E06B6B;
  --ld:rgba(255,255,255,.075);--lg:rgba(232,169,60,.26);
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;
  --fm:'SFMono-Regular',Menlo,Consolas,'Liberation Mono',monospace;
  --ez:cubic-bezier(.22,.7,.3,1);
  font-family:var(--fh);background:var(--void);color:var(--paper);
}
.al *{font-family:inherit;box-sizing:border-box;}
.al-wrap{max-width:1300px;margin:0 auto;padding:0 clamp(18px,3.4vw,48px);
  position:relative;z-index:2;}
.al em{font-style:normal;color:var(--gold);}
.al a{text-decoration:none;color:inherit;}
.al :focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:8px;}

[data-rv]{opacity:0;transform:translateY(24px);
  transition:opacity .8s var(--ez),transform .8s var(--ez);}
[data-rv].in{opacity:1;transform:none;}

/* ── shared ── */
.al-kick{display:inline-flex;align-items:center;gap:11px;margin-bottom:16px;
  font-size:10.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold);}
.al-kick i{width:26px;height:1.5px;background:var(--gold);flex-shrink:0;}

.al-sep{display:inline-flex;align-items:center;gap:12px;margin-bottom:14px;
  font-size:10px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;
  color:var(--gold);}
.al-sep i{width:26px;height:1px;background:linear-gradient(90deg,transparent,var(--gold));}
.al-sep i:last-child{background:linear-gradient(90deg,var(--gold),transparent);}
.al-sep.left i:first-child{background:linear-gradient(90deg,var(--gold),transparent);}

.al-head h2{margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.25rem);font-weight:800;
  line-height:1.16;letter-spacing:-.03em;color:#FFF;text-wrap:balance;}
.al-head p{margin:0;font-size:14px;line-height:1.78;color:var(--mute);max-width:62ch;}
.al-head.center{text-align:center;margin:0 auto clamp(32px,3.8vw,50px);max-width:680px;}
.al-head.center p{margin-inline:auto;}

.al-btn{position:relative;overflow:hidden;isolation:isolate;
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  padding:14px 28px;border-radius:9px;border:1.5px solid transparent;cursor:pointer;
  font-family:var(--fh);font-size:12.5px;font-weight:700;letter-spacing:.03em;
  white-space:nowrap;
  transition:transform .3s,box-shadow .3s,background .3s,color .3s,border-color .3s,filter .3s,opacity .2s;}
.al-btn.full{width:100%;}
.al-btn svg{transition:transform .3s;flex-shrink:0;}
.al-btn:hover svg{transform:translateX(3px);}
.al-btn.gold{background:linear-gradient(135deg,#FFD98A,#E8A93C 52%,#C08420);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.8),inset 0 1px 0 rgba(255,255,255,.45);}
.al-btn.gold::before{content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.7) 50%,transparent 62%);
  transform:translateX(-130%);transition:transform .85s var(--ez);}
.al-btn.gold:hover:not(:disabled){transform:translateY(-2px);
  box-shadow:0 16px 34px -12px rgba(232,169,60,.95);}
.al-btn.gold:hover:not(:disabled)::before{transform:translateX(130%);}
.al-btn:disabled{opacity:.6;cursor:default;}
.al-btn.line{background:rgba(255,255,255,.04);border-color:rgba(232,169,60,.42);
  color:var(--gold-lit);}
.al-btn.line:hover{background:rgba(232,169,60,.1);border-color:var(--gold);}
.al-btn.line:hover svg{transform:translateY(3px);}
.al-btn.wa{background:linear-gradient(135deg,var(--wa),var(--wa-2));color:#FFF;
  box-shadow:0 10px 24px -12px rgba(37,211,102,.85);}
.al-btn.wa:hover{transform:translateY(-2px);filter:brightness(1.07);}

/* ══════════ HERO ══════════ */
.al-hero{position:relative;overflow:hidden;
  padding:clamp(46px,6vw,88px) 0 clamp(48px,6vw,86px);
  background:linear-gradient(168deg,#12121A,#08080B 66%);
  border-bottom:1px solid var(--ld);}
.al-glow{position:absolute;top:-22%;right:-6%;width:640px;height:640px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.15),transparent 66%);filter:blur(78px);}
.al-grid{position:absolute;inset:0;pointer-events:none;z-index:0;opacity:.5;
  background-image:
    linear-gradient(rgba(232,169,60,.045) 1px,transparent 1px),
    linear-gradient(90deg,rgba(232,169,60,.045) 1px,transparent 1px);
  background-size:66px 66px;
  -webkit-mask-image:radial-gradient(ellipse 76% 76% at 32% 30%,#000,transparent);
          mask-image:radial-gradient(ellipse 76% 76% at 32% 30%,#000,transparent);}

.al-hero-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.02fr);
  gap:clamp(28px,3.6vw,58px);align-items:center;}
.al-hero h1{margin:0 0 16px;font-size:clamp(1.95rem,4.4vw,3.2rem);font-weight:800;
  line-height:1.08;letter-spacing:-.035em;color:#FFF;}
.al-hero-txt>p{margin:0 0 clamp(24px,3vw,32px);max-width:50ch;
  font-size:clamp(13.5px,1.05vw,15px);line-height:1.8;color:#ADA9A2;}
.al-hero-acts{display:flex;gap:11px;flex-wrap:wrap;margin-bottom:clamp(20px,2.4vw,28px);}
.al-hero-facts{display:flex;gap:clamp(12px,1.6vw,22px);flex-wrap:wrap;}
.al-hero-facts span{display:inline-flex;align-items:center;gap:7px;
  font-size:11.5px;font-weight:600;color:var(--dim);}
.al-hero-facts svg{color:var(--gold);flex-shrink:0;}

/* ══ TERMINAL ══ */
.al-term{overflow:hidden;border-radius:16px;
  background:linear-gradient(158deg,#141319,#0B0A0F);
  border:1px solid var(--lg);
  box-shadow:0 40px 90px -44px rgba(0,0,0,.95),
             0 0 60px -30px rgba(232,169,60,.35),
             inset 0 1px 0 rgba(255,255,255,.05);}
.al-term-bar{display:flex;align-items:center;gap:12px;
  padding:11px 15px;border-bottom:1px solid var(--ld);
  background:rgba(0,0,0,.32);}
.al-dots{display:flex;gap:6px;flex-shrink:0;}
.al-dots i{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.14);}
.al-dots i:first-child{background:rgba(224,107,107,.65);}
.al-dots i:nth-child(2){background:rgba(232,169,60,.6);}
.al-term-t{flex:1;min-width:0;font-size:10.5px;font-weight:600;
  letter-spacing:.06em;color:var(--dim);
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.al-term-live{display:inline-flex;align-items:center;gap:6px;flex-shrink:0;
  font-size:9.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;
  color:var(--up);}
.al-term-live i{width:5px;height:5px;border-radius:50%;background:var(--up);
  box-shadow:0 0 0 0 rgba(76,201,138,.75);animation:alBlip 2.2s ease-out infinite;}
@keyframes alBlip{70%{box-shadow:0 0 0 6px rgba(76,201,138,0)}100%{box-shadow:0 0 0 0 rgba(76,201,138,0)}}

.al-phases{display:flex;gap:5px;padding:12px 14px;
  border-bottom:1px solid var(--ld);overflow-x:auto;scrollbar-width:none;}
.al-phases::-webkit-scrollbar{display:none;}
.al-phase{display:inline-flex;align-items:center;gap:6px;flex-shrink:0;
  padding:6px 11px;border-radius:7px;
  background:rgba(255,255,255,.03);border:1px solid var(--ld);
  font-size:9.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;
  color:rgba(238,235,228,.35);
  transition:background .4s,border-color .4s,color .4s;}
.al-phase.done{color:rgba(76,201,138,.7);border-color:rgba(76,201,138,.24);}
.al-phase.on{background:rgba(232,169,60,.14);border-color:var(--gold);
  color:var(--gold-lit);
  box-shadow:0 0 18px -6px rgba(232,169,60,.7);}

.al-log{height:clamp(178px,20vw,214px);overflow:hidden;
  padding:14px 16px;background:rgba(0,0,0,.28);}
.al-line{display:flex;align-items:flex-start;gap:9px;margin:0 0 8px;
  font-family:var(--fm);font-size:11.5px;line-height:1.5;
  animation:alIn .34s var(--ez);}
@keyframes alIn{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
.al-caret{flex-shrink:0;color:var(--gold-dim);opacity:.65;}
.al-line.dim{color:#7C7972;}
.al-line.ok{color:var(--up);}
.al-line.gold{color:var(--gold-lit);}
.al-line.cursor i{display:inline-block;width:7px;height:13px;
  background:var(--gold);animation:alCur 1s steps(2) infinite;}
@keyframes alCur{50%{opacity:0}}

.al-pos{display:flex;align-items:center;gap:clamp(12px,2vw,24px);flex-wrap:wrap;
  padding:0 16px;max-height:0;overflow:hidden;
  border-top:1px solid transparent;
  background:linear-gradient(90deg,rgba(232,169,60,.09),transparent);
  transition:max-height .45s var(--ez),padding .45s var(--ez),border-color .45s;}
.al-pos.on{max-height:70px;padding:13px 16px;border-top-color:var(--lg);}
.al-pos-l{display:flex;flex-direction:column;gap:2px;flex-shrink:0;}
.al-pos-l b{font-size:12.5px;font-weight:800;letter-spacing:.02em;color:#FFF;}
.al-pos-l small{font-size:10px;font-weight:700;letter-spacing:.1em;color:var(--up);}
.al-pos-m{display:flex;flex-direction:column;gap:3px;
  font-family:var(--fm);font-size:12px;color:var(--paper);}
.al-pos-m i{font-family:var(--fh);font-style:normal;
  font-size:8.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:var(--dim);}

.al-term-note{margin:0;padding:11px 16px;
  border-top:1px solid var(--ld);background:rgba(0,0,0,.24);
  font-size:9.5px;line-height:1.6;color:var(--dim);}

/* ══════════ LIFECYCLE ══════════ */
.al-life{padding:clamp(48px,6vw,88px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.al-life-grid{position:relative;display:grid;grid-template-columns:repeat(4,1fr);
  gap:clamp(12px,1.4vw,18px);}
.al-life-rail{position:absolute;top:46px;left:8%;right:8%;height:1px;z-index:0;
  background:linear-gradient(90deg,transparent,rgba(232,169,60,.35) 10%,rgba(232,169,60,.35) 90%,transparent);}
.al-life-c{position:relative;z-index:2;padding:clamp(20px,2.2vw,26px);
  border-radius:15px;
  background:linear-gradient(158deg,rgba(21,20,26,.92),rgba(12,11,15,.95));
  border:1px solid var(--ld);
  transition:transform .38s var(--ez),border-color .38s,box-shadow .38s;}
.al-life-c:hover{transform:translateY(-6px);border-color:rgba(232,169,60,.45);
  box-shadow:0 26px 52px -26px rgba(232,169,60,.5);}
.al-life-top{display:flex;align-items:center;justify-content:space-between;
  gap:12px;margin-bottom:16px;}
.al-life-i{display:grid;place-items:center;width:48px;height:48px;flex-shrink:0;
  border-radius:14px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.22);color:var(--gold);
  transition:background .36s,color .36s,transform .36s;}
.al-life-c:hover .al-life-i{background:var(--gold);color:#1A1203;
  transform:rotate(-6deg) scale(1.06);}
.al-life-top b{font-family:var(--fm);font-size:22px;font-weight:700;
  letter-spacing:-.04em;color:rgba(255,255,255,.09);}
.al-life-c h3{margin:0 0 10px;font-size:15px;font-weight:700;
  letter-spacing:-.02em;color:#FFF;}
.al-life-c p{margin:0;font-size:12.5px;line-height:1.75;color:var(--mute);}

/* ══════════ INSTRUMENTS ══════════ */
.al-mkt{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.al-mkt-grid{display:grid;grid-template-columns:repeat(4,1fr);
  gap:clamp(12px,1.4vw,18px);margin-top:clamp(26px,3vw,38px);}
.al-mkt-c{display:flex;flex-direction:column;padding:clamp(20px,2.2vw,26px);
  border-radius:15px;background:rgba(255,255,255,.025);border:1px solid var(--ld);
  transition:border-color .36s,background .36s,transform .36s var(--ez);}
.al-mkt-c:hover{border-color:rgba(232,169,60,.42);background:rgba(232,169,60,.05);
  transform:translateY(-4px);}
.al-mkt-top{display:flex;align-items:center;justify-content:space-between;
  gap:10px;margin-bottom:12px;}
.al-mkt-top b{font-family:var(--fm);font-size:16px;font-weight:700;
  letter-spacing:.01em;color:#FFF;}
.al-mkt-tag{padding:4px 10px;border-radius:6px;flex-shrink:0;
  background:rgba(232,169,60,.12);border:1px solid rgba(232,169,60,.2);
  font-size:8.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;
  color:var(--gold-lit);}
.al-mkt-c p{margin:0 0 16px;flex:1;font-size:12.5px;line-height:1.74;color:var(--mute);}
.al-mkt-tf{display:inline-flex;align-items:center;gap:7px;
  font-family:var(--fm);font-size:11px;color:var(--gold-dim);}

/* ══════════ SETUP ══════════ */
.al-setup{padding:clamp(48px,6vw,88px) 0;
  background:linear-gradient(180deg,#0B0A0E,#08080B);}
.al-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(12px,1.4vw,18px);}
.al-step{position:relative;overflow:hidden;padding:clamp(22px,2.4vw,28px);
  border-radius:15px;
  background:linear-gradient(158deg,rgba(21,20,26,.92),rgba(12,11,15,.95));
  border:1px solid var(--ld);
  transition:transform .38s var(--ez),border-color .38s,box-shadow .38s;}
.al-step::after{content:'';position:absolute;left:0;top:0;height:2px;width:100%;
  background:linear-gradient(90deg,var(--gold-dim),var(--gold-lit));
  transform:scaleX(0);transform-origin:left;transition:transform .5s var(--ez);}
.al-step:hover{transform:translateY(-6px);border-color:rgba(232,169,60,.45);
  box-shadow:0 26px 52px -26px rgba(232,169,60,.5);}
.al-step:hover::after{transform:scaleX(1);}
.al-step-n{display:block;margin-bottom:16px;
  font-family:var(--fm);font-size:10px;font-weight:700;
  letter-spacing:.22em;text-transform:uppercase;color:var(--gold);}
.al-step-i{display:grid;place-items:center;width:46px;height:46px;margin-bottom:16px;
  border-radius:50%;
  background:radial-gradient(circle at 50% 28%,#191510,#0A090B);
  border:1.5px solid rgba(232,169,60,.55);color:var(--gold);
  box-shadow:0 0 22px -8px rgba(232,169,60,.7);
  transition:transform .36s var(--ez),border-color .36s;}
.al-step:hover .al-step-i{transform:translateY(-3px);border-color:var(--gold);}
.al-step h3{margin:0 0 9px;font-size:15px;font-weight:700;
  letter-spacing:-.02em;color:#FFF;}
.al-step p{margin:0 0 16px;font-size:12.5px;line-height:1.74;color:var(--mute);}
.al-step-time{display:inline-flex;align-items:center;gap:6px;
  padding:5px 11px;border-radius:100px;
  background:rgba(255,255,255,.04);border:1px solid var(--ld);
  font-size:10px;font-weight:700;letter-spacing:.06em;color:var(--dim);}
.al-step-time svg{color:var(--gold-dim);}

/* ══════════ SPECS + NOPE ══════════ */
.al-spec{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.al-spec-grid{display:grid;grid-template-columns:1fr 1fr;
  gap:clamp(28px,4vw,60px);align-items:start;}
.al-spec-grid h2{margin:0 0 22px;font-size:clamp(1.35rem,2.6vw,1.9rem);font-weight:800;
  letter-spacing:-.03em;color:#FFF;}

.al-specs{list-style:none;margin:0;padding:0;
  display:flex;flex-direction:column;gap:10px;}
.al-specs li{display:flex;gap:14px;padding:16px 18px;border-radius:13px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);
  transition:border-color .3s,background .3s;}
.al-specs li:hover{border-color:rgba(232,169,60,.4);background:rgba(232,169,60,.05);}
.al-spec-i{display:grid;place-items:center;width:38px;height:38px;flex-shrink:0;
  border-radius:11px;background:rgba(232,169,60,.12);color:var(--gold);}
.al-spec-t{display:flex;flex-direction:column;gap:3px;min-width:0;}
.al-spec-t i{font-style:normal;font-size:9.5px;font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--dim);}
.al-spec-t b{font-size:14px;font-weight:700;letter-spacing:-.015em;color:#FFF;}
.al-spec-t small{font-size:11.5px;line-height:1.6;color:var(--mute);}

.al-nope{list-style:none;margin:0;padding:0;
  display:flex;flex-direction:column;gap:10px;}
.al-nope li{display:flex;gap:14px;padding:16px 18px;border-radius:13px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);
  transition:border-color .3s,transform .3s;}
.al-nope li:hover{border-color:rgba(232,169,60,.4);transform:translateX(4px);}
.al-nope-i{display:grid;place-items:center;width:32px;height:32px;flex-shrink:0;
  border-radius:9px;background:rgba(232,169,60,.13);color:var(--gold-dim);}
.al-nope li b{display:block;margin-bottom:5px;font-size:13.5px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.al-nope li small{font-size:11.5px;line-height:1.7;color:var(--mute);}

/* ══════════ TRIAL ══════════ */
.al-trial{position:relative;overflow:hidden;padding:clamp(50px,6vw,90px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.al-trial-glow{position:absolute;left:50%;top:-14%;transform:translateX(-50%);
  width:760px;height:520px;border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.14),transparent 66%);filter:blur(80px);}
.al-trial-in{display:grid;grid-template-columns:minmax(0,1fr) 380px;
  gap:clamp(24px,3.4vw,54px);align-items:center;}
.al-trial-l h2{margin:0 0 14px;font-size:clamp(1.5rem,3vw,2.2rem);font-weight:800;
  letter-spacing:-.03em;line-height:1.16;color:#FFF;}
.al-trial-l>p{margin:0 0 clamp(22px,2.6vw,30px);max-width:48ch;
  font-size:13.5px;line-height:1.8;color:var(--mute);}

.al-price{display:flex;align-items:baseline;gap:12px;
  padding-bottom:clamp(18px,2.2vw,24px);margin-bottom:clamp(18px,2.2vw,24px);
  border-bottom:1px solid var(--ld);}
.al-price-v{font-size:clamp(2.2rem,4vw,3rem);font-weight:800;
  letter-spacing:-.045em;line-height:1;color:var(--gold);
  text-shadow:0 2px 24px rgba(232,169,60,.45);}
.al-price-c{display:flex;flex-direction:column;gap:3px;
  font-size:13px;font-weight:700;color:var(--paper);}
.al-price-c small{font-size:11px;font-weight:500;color:var(--dim);}

.al-price-list{list-style:none;margin:0;padding:0;
  display:flex;flex-direction:column;gap:11px;}
.al-price-list li{display:flex;align-items:center;gap:11px;
  font-size:13px;color:#B4B0A8;}
.al-price-list svg{flex-shrink:0;color:var(--gold);}

.al-trial-card{padding:clamp(24px,2.6vw,32px);border-radius:18px;
  background:linear-gradient(158deg,#17161E,#0E0D13);
  border:1px solid var(--lg);
  box-shadow:0 36px 80px -44px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.05);}
.al-trial-head{margin-bottom:20px;}
.al-trial-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:14px;
  padding:6px 15px;border-radius:100px;
  background:rgba(76,201,138,.12);border:1px solid rgba(76,201,138,.3);
  font-size:9.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;
  color:var(--up);}
.al-trial-tag i{width:5px;height:5px;border-radius:50%;background:var(--up);
  box-shadow:0 0 8px 1px rgba(76,201,138,.8);}
.al-trial-head h3{margin:0 0 7px;font-size:18px;font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.al-trial-head p{margin:0;font-size:12px;line-height:1.68;color:var(--mute);}

.al-f{display:block;margin-bottom:14px;}
.al-f>span:first-child{display:block;margin-bottom:7px;
  font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
  color:rgba(238,235,228,.6);}
.al-f>span:first-child i{font-style:normal;color:var(--gold);}
.al-in{display:flex;align-items:center;gap:10px;padding:0 14px;border-radius:10px;
  background:rgba(0,0,0,.45);border:1px solid var(--ld);
  transition:border-color .26s,box-shadow .26s;}
.al-in:focus-within{border-color:var(--gold);box-shadow:0 0 0 3px rgba(232,169,60,.1);}
.al-in>svg{flex-shrink:0;color:var(--gold-dim);}
.al-in input{flex:1;min-width:0;padding:13px 0;border:0;outline:none;background:none;
  color:var(--paper);font-family:var(--fh);font-size:13px;}
.al-in input::placeholder{color:#4E4B47;}
.al-err{margin:0 0 12px;font-size:11.5px;color:var(--bad);}
.al-safe{display:flex;align-items:center;justify-content:center;gap:7px;
  margin:13px 0 0;font-size:10.5px;line-height:1.5;color:var(--dim);text-align:center;}
.al-safe svg{color:var(--gold-dim);flex-shrink:0;}

.al-done{text-align:center;}
.al-done-i{display:grid;place-items:center;width:64px;height:64px;margin:0 auto 18px;
  border-radius:50%;color:var(--up);
  background:rgba(76,201,138,.1);border:1.5px solid rgba(76,201,138,.35);
  animation:alPop .5s var(--ez);}
@keyframes alPop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}}
.al-done h3{margin:0 0 10px;font-size:17px;font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.al-done p{margin:0 0 22px;font-size:12.5px;line-height:1.75;color:var(--mute);}

/* ══════════ FAQ ══════════ */
.al-faq{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.al-faq-grid{display:grid;grid-template-columns:.9fr 1.1fr;
  gap:clamp(28px,4vw,64px);align-items:start;}
.al-faq-grid h2{margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.2rem);font-weight:800;
  line-height:1.16;letter-spacing:-.03em;color:#FFF;}
.al-faq-lead{margin:0 0 24px;font-size:13.5px;line-height:1.76;color:var(--mute);
  max-width:38ch;}

.al-faqs{border-top:1px solid var(--ld);}
.al-faq-i{border-bottom:1px solid var(--ld);}
.al-faq-q{display:flex;align-items:center;justify-content:space-between;gap:16px;
  width:100%;padding:17px 2px;background:none;border:0;cursor:pointer;text-align:left;
  font-family:var(--fh);font-size:13.5px;font-weight:700;letter-spacing:-.01em;
  color:var(--paper);transition:color .28s;}
.al-faq-q:hover,.al-faq-i.on .al-faq-q{color:var(--gold);}
.al-faq-q svg{flex-shrink:0;color:var(--gold-dim);transition:transform .38s var(--ez);}
.al-faq-i.on .al-faq-q svg{transform:rotate(180deg);}
.al-faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .42s var(--ez);}
.al-faq-i.on .al-faq-a{grid-template-rows:1fr;}
.al-faq-a>div{overflow:hidden;}
.al-faq-a p{margin:0;padding:0 30px 18px 2px;font-size:13px;line-height:1.82;color:var(--mute);}

/* ══════════ CLOSE ══════════ */
.al-close{position:relative;overflow:hidden;
  padding:clamp(44px,5vw,72px) 0 clamp(50px,6vw,88px);
  background:radial-gradient(820px 380px at 50% 0%,rgba(232,169,60,.13),transparent 66%),var(--void);}
.al-cta{display:flex;align-items:center;gap:clamp(16px,2.2vw,28px);flex-wrap:wrap;
  padding:clamp(22px,2.6vw,32px);border-radius:18px;
  background:linear-gradient(120deg,rgba(36,29,15,.72),rgba(13,12,16,.9));
  border:1px solid var(--lg);}
.al-cta-i{display:grid;place-items:center;width:54px;height:54px;flex-shrink:0;
  border-radius:15px;background:rgba(232,169,60,.14);
  border:1px solid rgba(232,169,60,.26);color:var(--gold);}
.al-cta-t{flex:1;min-width:220px;display:flex;flex-direction:column;gap:6px;}
.al-cta-t b{font-size:clamp(15px,1.5vw,18px);font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.al-cta-t small{font-size:12.5px;line-height:1.68;color:var(--mute);}

.al-risk{display:flex;gap:14px;margin-top:clamp(22px,2.6vw,32px);
  padding:clamp(18px,2.2vw,26px);border-radius:14px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);}
.al-risk-i{display:grid;place-items:center;width:36px;height:36px;flex-shrink:0;
  border-radius:11px;background:var(--gold);color:#1A1203;}
.al-risk strong{display:block;margin-bottom:8px;font-size:11px;font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--gold-lit);}
.al-risk p{margin:0;font-size:11.5px;line-height:1.9;color:var(--dim);}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:1080px){
  .al-hero-in{grid-template-columns:1fr;gap:32px;}
  .al-life-grid,.al-mkt-grid,.al-steps{grid-template-columns:repeat(2,1fr);}
  .al-life-rail{display:none;}
  .al-trial-in{grid-template-columns:1fr;}
  .al-trial-card{max-width:460px;}
  .al-spec-grid,.al-faq-grid{grid-template-columns:1fr;gap:34px;}
}
@media (max-width:640px){
  .al-life-grid,.al-mkt-grid,.al-steps{grid-template-columns:1fr;}
  .al-hero-acts{flex-direction:column;}
  .al-hero-acts .al-btn{width:100%;}
  .al-log{height:170px;}
  .al-line{font-size:10.5px;}
  .al-pos{gap:14px;}
  .al-pos.on{max-height:130px;}
  .al-cta{flex-direction:column;align-items:flex-start;}
  .al-cta .al-btn{width:100%;}
  .al-risk{flex-direction:column;}
  .al-trial-card{max-width:none;}
}
@media (prefers-reduced-motion:reduce){
  [data-rv]{opacity:1;transform:none;}
  .al *{transition-duration:.01ms !important;animation:none !important;}
}`;
