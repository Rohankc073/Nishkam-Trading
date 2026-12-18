import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

/* TODO: real hero image at client/public/news-hero.jpg */
const HERO_IMG = "/news-hero.webp";

/* paste your Apps Script deployment URL here */
const NEWSLETTER_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || "";

const PER_PAGE = 8;

/* Requires a `category` column on the news table — see the SQL below.
   Posts with no category still appear under "All News". */
const CATEGORIES = [
  "All News",
  "Market Analysis",
  "Academy Updates",
  "Trading Insights",
  "Economy",
  "Events",
  "Press Releases",
];

/* TODO: real topics — clicking one runs a search */
const TOPICS = [
  "Inflation",
  "FederalReserve",
  "Gold",
  "Stocks",
  "TradingStrategy",
  "MarketOutlook",
];

/* ── live market groups ── */
const MARKETS = {
  Forex: [
    { label: "EUR/USD", flag: "🇪🇺", fx: "eur", invert: true },
    { label: "GBP/USD", flag: "🇬🇧", fx: "gbp", invert: true },
    { label: "USD/JPY", flag: "🇯🇵", fx: "jpy", invert: false },
    { label: "USD/INR", flag: "🇮🇳", fx: "inr", invert: false },
    { label: "AUD/USD", flag: "🇦🇺", fx: "aud", invert: true },
  ],
  Commodities: [
    { label: "Gold", flag: "🥇", fx: "xau", invert: true },
    { label: "Silver", flag: "🥈", fx: "xag", invert: true },
    { label: "Platinum", flag: "⚪", fx: "xpt", invert: true },
    { label: "Palladium", flag: "🔘", fx: "xpd", invert: true },
  ],
  Crypto: [
    { label: "BTC/USD", flag: "₿", binance: "BTCUSDT" },
    { label: "ETH/USD", flag: "Ξ", binance: "ETHUSDT" },
    { label: "SOL/USD", flag: "◎", binance: "SOLUSDT" },
    { label: "BNB/USD", flag: "◈", binance: "BNBUSDT" },
    { label: "XRP/USD", flag: "✕", binance: "XRPUSDT" },
  ],
};

const I = {
  arrow: "M5 12h13M12 5l7 7-7 7",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9",
  cal: "M7 3v3M17 3v3M3.5 9h17M5 5h14a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 19 21H5a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 5 5z",
  alert:
    "M12 9.2v4.4M12 17.2h.01M10.3 3.9L2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  empty: "M4 6h16v13H4zM4 10h16M8 3v4M16 3v4",
  star: "M12 2.6l2.85 5.9 6.45.92-4.67 4.5 1.11 6.4L12 17.3l-5.74 3.02 1.11-6.4L2.7 9.42l6.45-.92z",
  chart: "M3 3v18h18M7 15l3.5-4 3 2.5L21 7",
  mail: "M3 5h18v14H3zM3 7l9 6.5L21 7",
  fire: "M12 22c4 0 6.5-2.6 6.5-6 0-4.4-4-5.6-3.2-10C12.6 7.4 12 9.6 12 11c-1-.9-1.4-2.2-1.4-3.6C8 9.6 5.5 12 5.5 16c0 3.4 2.5 6 6.5 6z",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  list: "M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",
  chev: "M6 9l6 6 6-6",
  doc: "M8 3h8l4 4v14H4V3h4zM15 3v5h5M8 13h8M8 17h5",
  check: "M20 6L9 17l-5-5",
};

const Ico = ({ d, size = 20, sw = 1.7, fill = "none" }) => (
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

export const fmtDate = (d) => {
  if (!d) return "";
  const dt = new Date(d);
  if (isNaN(dt)) return "";
  return dt.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

export const readTime = (body) => {
  const words = (body || "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};

export const excerpt = (body, n = 150) => {
  const t = (body || "").replace(/\s+/g, " ").trim();
  return t.length > n ? t.slice(0, n).replace(/\s\S*$/, "") + "…" : t;
};

const fmtPx = (v) => {
  if (v == null || isNaN(v)) return "—";
  if (v >= 1000) return v.toLocaleString("en-US", { maximumFractionDigits: 2 });
  if (v >= 10) return v.toFixed(2);
  return v.toFixed(4);
};

/* tiny sparkline built from polled history */
function Spark({ points, up }) {
  if (!points || points.length < 2)
    return <span className="mk-spark flat" aria-hidden="true" />;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  const d = points
    .map(
      (v, i) =>
        `${(i / (points.length - 1)) * 56},${16 - ((v - min) / span) * 13}`,
    )
    .join(" L");
  return (
    <svg
      className="mk-spark"
      viewBox="0 0 56 18"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d={`M${d}`}
        fill="none"
        stroke={up ? "#3FBE83" : "#D96060"}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MarketSnapshot() {
  const [tab, setTab] = useState("Forex");
  const [quotes, setQuotes] = useState({});
  const hist = useRef({});
  const lastPx = useRef({});

  useEffect(() => {
    let alive = true;

    const apply = (label, price, chg) => {
      if (!alive) return;
      lastPx.current[label] = price;
      const h = hist.current[label] || [];
      h.push(price);
      hist.current[label] = h.slice(-24);
      setQuotes((q) => ({
        ...q,
        [label]: { price, chg, pts: [...hist.current[label]] },
      }));
    };

    const poll = async () => {
      const crypto = MARKETS.Crypto;
      try {
        const arr = JSON.stringify(crypto.map((s) => s.binance));
        const rows = await fetch(
          `https://api.binance.com/api/v3/ticker/24hr?symbols=${encodeURIComponent(arr)}`,
        ).then((r) => r.json());
        rows.forEach((rw) => {
          const s = crypto.find((x) => x.binance === rw.symbol);
          if (s) apply(s.label, +rw.lastPrice, +rw.priceChangePercent);
        });
      } catch {}

      const fx = [...MARKETS.Forex, ...MARKETS.Commodities];
      try {
        const d = await fetch(
          "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json",
        ).then((r) => r.json());
        const usd = d.usd || {};
        fx.forEach((s) => {
          const raw = usd[s.fx];
          if (raw == null) return;
          const price = s.invert ? 1 / raw : raw;
          const prev = lastPx.current[s.label];
          apply(s.label, price, prev ? ((price - prev) / prev) * 100 : 0);
        });
      } catch {}
    };

    poll();
    const id = setInterval(() => {
      if (!document.hidden) poll();
    }, 15000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  return (
    <div className="sb-card">
      <div className="sb-head">
        <h3>
          <Ico d={I.chart} size={16} />
          Market Snapshot
        </h3>
        <span className="sb-live">
          <i />
          Live
        </span>
      </div>

      <div className="mk-tabs">
        {Object.keys(MARKETS).map((k) => (
          <button
            type="button"
            key={k}
            className={"mk-tab" + (tab === k ? " on" : "")}
            onClick={() => setTab(k)}
          >
            {k}
          </button>
        ))}
      </div>

      <ul className="mk-list">
        {MARKETS[tab].map((s) => {
          const q = quotes[s.label];
          const up = q && q.chg >= 0;
          return (
            <li key={s.label}>
              <span className="mk-sym">
                <b aria-hidden="true">{s.flag}</b>
                {s.label}
              </span>
              <span className="mk-px">{q ? fmtPx(q.price) : "…"}</span>
              <span className={"mk-ch " + (q ? (up ? "up" : "dn") : "flat")}>
                {q ? `${up ? "+" : "−"}${Math.abs(q.chg).toFixed(2)}%` : "—"}
              </span>
              <Spark points={q?.pts} up={up} />
            </li>
          );
        })}
      </ul>

      <p className="mk-note">
        Rates refresh every 15 seconds. Indicative only — not for trading
        decisions.
      </p>
    </div>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle");
  const [err, setErr] = useState("");

  const submit = async () => {
    const v = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      setErr("Enter a valid email");
      return;
    }
    setErr("");
    setState("sending");
    try {
      if (NEWSLETTER_ENDPOINT) {
        await fetch(NEWSLETTER_ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          body: new URLSearchParams({ email: v, source: "news-sidebar" }),
        });
      }
      setState("done");
      setEmail("");
    } catch {
      setState("idle");
      setErr("Something went wrong. Try again.");
    }
  };

  return (
    <div className="sb-card nl">
      <span className="nl-i">
        <Ico d={I.mail} size={20} />
      </span>
      <h3>Never Miss an Update</h3>
      <p>
        Subscribe to our newsletter and get the latest news and insights
        delivered to you.
      </p>

      {state === "done" ? (
        <p className="nl-ok">
          <Ico d={I.check} size={16} sw={2.3} />
          You're on the list.
        </p>
      ) : (
        <>
          <div className="nl-row">
            <input
              type="email"
              value={email}
              placeholder="Enter your email address"
              aria-label="Email address"
              onChange={(e) => {
                setEmail(e.target.value);
                setErr("");
              }}
              onKeyDown={(e) => e.key === "Enter" && submit()}
            />
            <button
              type="button"
              onClick={submit}
              disabled={state === "sending"}
            >
              {state === "sending" ? "…" : "Subscribe"}
            </button>
          </div>
          {err && <span className="nl-err">{err}</span>}
        </>
      )}
    </div>
  );
}

export default function News() {
  const [posts, setPosts] = useState([]);
  const [state, setState] = useState("loading");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(CATEGORIES[0]);
  const [sort, setSort] = useState("Latest");
  const [view, setView] = useState("grid");
  const [shown, setShown] = useState(PER_PAGE);

  useEffect(() => {
    let alive = true;
    api
      .get("/api/news")
      .then((rows) => {
        if (!alive) return;
        setPosts(Array.isArray(rows) ? rows : []);
        setState("ok");
      })
      .catch(() => alive && setState("error"));
    return () => {
      alive = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    let out = posts;
    if (cat !== CATEGORIES[0]) out = out.filter((p) => p.category === cat);
    if (term)
      out = out.filter(
        (p) =>
          (p.title || "").toLowerCase().includes(term) ||
          (p.body || "").toLowerCase().includes(term),
      );
    out = [...out].sort((a, b) => {
      const d = new Date(b.created_at) - new Date(a.created_at);
      return sort === "Latest" ? d : -d;
    });
    return out;
  }, [posts, q, cat, sort]);

  const [lead, ...rest] = filtered;
  const visible = rest.slice(0, shown);

  const reset = (fn) => {
    fn();
    setShown(PER_PAGE);
  };

  return (
    <div className="nw">
      <style>{CSS}</style>

      {/* ═══ HERO ═══ */}
      <section
        className="nw-hero"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      >
        <span className="nw-hero-scrim" aria-hidden="true" />
        <div className="nw-wrap nw-hero-in">
          <span className="nw-kick">
            <i aria-hidden="true" />
            Stay informed. Stay ahead.
          </span>
          <h1>
            News &amp; <em>Insights</em>
          </h1>
          <p>
            Expert analysis, market updates, and trading insights
            <br />
            to help you navigate the financial markets with confidence.
          </p>
          <a href="#nw-feed" className="nw-btn gold">
            Explore All News <Ico d={I.arrow} size={15} />
          </a>
        </div>
      </section>

      {/* ═══ TOOLBAR ═══ */}
      <div className="nw-bar" id="nw-feed">
        <div className="nw-wrap nw-bar-in">
          <div className="nw-cats">
            {CATEGORIES.map((c) => (
              <button
                type="button"
                key={c}
                className={"nw-cat" + (cat === c ? " on" : "")}
                onClick={() => reset(() => setCat(c))}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="nw-tools">
            <label className="nw-sort">
              <span>Sort by:</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option>Latest</option>
                <option>Oldest</option>
              </select>
              <Ico d={I.chev} size={14} />
            </label>

            <div className="nw-view">
              <button
                type="button"
                className={view === "grid" ? "on" : ""}
                onClick={() => setView("grid")}
                aria-label="Grid view"
              >
                <Ico d={I.grid} size={15} />
              </button>
              <button
                type="button"
                className={view === "list" ? "on" : ""}
                onClick={() => setView("list")}
                aria-label="List view"
              >
                <Ico d={I.list} size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ BODY ═══ */}
      <section className="nw-body">
        <div className="nw-wrap nw-shell">
          <div className="nw-main">
            <label className="nw-search">
              <Ico d={I.search} size={16} />
              <input
                type="search"
                value={q}
                placeholder="Search articles…"
                aria-label="Search news"
                onChange={(e) => reset(() => setQ(e.target.value))}
              />
              {q && (
                <button
                  type="button"
                  onClick={() => setQ("")}
                  aria-label="Clear search"
                >
                  Clear
                </button>
              )}
            </label>

            {state === "loading" && (
              <>
                <div className="nw-skel lead" />
                <div className="nw-grid">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div className="nw-skel" key={i} />
                  ))}
                </div>
              </>
            )}

            {state === "error" && (
              <div className="nw-msg">
                <span className="nw-msg-i err">
                  <Ico d={I.alert} size={22} />
                </span>
                <h3>Couldn't load the news</h3>
                <p>
                  Something went wrong reaching the server. Please refresh, or
                  try again in a moment.
                </p>
              </div>
            )}

            {state === "ok" && filtered.length === 0 && (
              <div className="nw-msg">
                <span className="nw-msg-i">
                  <Ico d={I.empty} size={22} />
                </span>
                <h3>
                  {q || cat !== CATEGORIES[0]
                    ? "No matches"
                    : "Nothing published yet"}
                </h3>
                <p>
                  {q || cat !== CATEGORIES[0]
                    ? "Try a different search or category."
                    : "New posts will appear here as soon as they go live."}
                </p>
                {(q || cat !== CATEGORIES[0]) && (
                  <button
                    type="button"
                    className="nw-btn ghost"
                    onClick={() =>
                      reset(() => {
                        setQ("");
                        setCat(CATEGORIES[0]);
                      })
                    }
                  >
                    Reset filters
                  </button>
                )}
              </div>
            )}

            {state === "ok" && lead && (
              <>
                <Link to={`/news/${lead.slug}`} className="nw-lead">
                  <span className="nw-lead-media">
                    {lead.image_path ? (
                      <img src={lead.image_path} alt="" loading="lazy" />
                    ) : (
                      <span className="nw-ph" aria-hidden="true" />
                    )}
                    <span className="nw-lead-scrim" aria-hidden="true" />
                    <span className="nw-feat">
                      <Ico d={I.star} size={11} fill="currentColor" />
                      Featured
                    </span>
                  </span>
                  <span className="nw-lead-txt">
                    <span className="nw-date">{fmtDate(lead.created_at)}</span>
                    <h2>{lead.title}</h2>
                    <p>{excerpt(lead.body, 190)}</p>
                    <span className="nw-lead-foot">
                      <span className="nw-by">
                        <b aria-hidden="true">N</b>
                        {/* TODO: real author field */}
                        Nishkam Research Team
                      </span>
                      <span className="nw-more">
                        Read More <Ico d={I.arrow} size={14} />
                      </span>
                    </span>
                  </span>
                </Link>

                <div
                  className={"nw-grid" + (view === "list" ? " as-list" : "")}
                >
                  {visible.map((p) => (
                    <Link to={`/news/${p.slug}`} className="nw-card" key={p.id}>
                      <span className="nw-card-media">
                        {p.image_path ? (
                          <img src={p.image_path} alt="" loading="lazy" />
                        ) : (
                          <span className="nw-ph" aria-hidden="true" />
                        )}
                      </span>
                      <span className="nw-card-txt">
                        <span className="nw-card-top">
                          {p.category && (
                            <span className="nw-tagx">{p.category}</span>
                          )}
                          <span className="nw-date">
                            {fmtDate(p.created_at)}
                          </span>
                        </span>
                        <h3>{p.title}</h3>
                        <p>{excerpt(p.body)}</p>
                        <span className="nw-more sm">
                          Read More <Ico d={I.arrow} size={13} />
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>

                {rest.length > shown && (
                  <div className="nw-load">
                    <button
                      type="button"
                      className="nw-btn gold"
                      onClick={() => setShown((s) => s + PER_PAGE)}
                    >
                      Load more articles
                    </button>
                    <p>
                      Showing {visible.length + 1} of {filtered.length}
                    </p>
                  </div>
                )}

                <div className="nw-promo">
                  <span className="nw-promo-i">
                    <Ico d={I.doc} size={22} />
                  </span>
                  <span className="nw-promo-t">
                    <b>In-Depth Analysis by Industry Experts</b>
                    <small>
                      Get detailed reports, exclusive insights, and expert
                      opinions to make informed trading and investment
                      decisions.
                    </small>
                  </span>
                  <Link to="/free-learning" className="nw-btn line">
                    Start learning <Ico d={I.arrow} size={14} />
                  </Link>
                </div>
              </>
            )}
          </div>

          <aside className="nw-side">
            <MarketSnapshot />
            <Newsletter />

            <div className="sb-card">
              <div className="sb-head">
                <h3>
                  <Ico d={I.fire} size={16} />
                  Trending Topics
                </h3>
              </div>
              <div className="tp-wrap">
                {TOPICS.map((t) => (
                  <button
                    type="button"
                    key={t}
                    className="tp"
                    onClick={() => reset(() => setQ(t))}
                  >
                    #{t}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export const CSS = `
.nw{
  --gold:#E8A93C;--gold-dim:#C98F26;--gold-lit:#FFD98A;
  --void:#08080B;--void-2:#0E0E14;--card:#121117;
  --paper:#EEEBE4;--mute:#8E8A82;--dim:#66635D;
  --ld:rgba(255,255,255,.075);--lg:rgba(232,169,60,.26);
  --up:#3FBE83;--dn:#D96060;
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;
  --ez:cubic-bezier(.22,.7,.3,1);
  font-family:var(--fh);background:var(--void);color:var(--paper);
}
.nw *{font-family:inherit;box-sizing:border-box;}
.nw-wrap{max-width:1300px;margin:0 auto;padding:0 clamp(18px,3.4vw,44px);position:relative;z-index:2;}
.nw em{font-style:normal;color:var(--gold);}
.nw a{text-decoration:none;color:inherit;}
.nw :focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:8px;}

/* ══ HERO ══ */
.nw-hero{position:relative;overflow:hidden;
  background-color:#0A0A0D;background-size:cover;background-position:center right;
  padding:clamp(52px,7vw,104px) 0 clamp(48px,6vw,92px);}
.nw-hero-scrim{position:absolute;inset:0;z-index:1;pointer-events:none;
  background:
    linear-gradient(96deg,rgba(8,8,11,.96) 0%,rgba(8,8,11,.86) 32%,rgba(8,8,11,.42) 58%,rgba(8,8,11,.2) 100%),
    linear-gradient(180deg,rgba(8,8,11,.5),transparent 30%,rgba(8,8,11,.7));}
.nw-hero-in{max-width:640px;}
.nw-kick{display:inline-flex;align-items:center;gap:11px;margin-bottom:16px;
  font-size:10.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold);}
.nw-kick i{width:26px;height:1.5px;background:var(--gold);flex-shrink:0;}
.nw-hero h1{margin:0 0 16px;font-size:clamp(2rem,4.6vw,3.4rem);font-weight:800;
  line-height:1.08;letter-spacing:-.035em;color:#FFF;
  text-shadow:0 2px 30px rgba(0,0,0,.9);}
.nw-hero p{margin:0 0 clamp(24px,3vw,34px);font-size:clamp(13.5px,1.05vw,15px);
  line-height:1.78;color:#B4B0A8;text-shadow:0 1px 18px rgba(0,0,0,.9);}

/* ══ TOOLBAR ══ */
.nw-bar{position:relative;z-index:3;
  background:rgba(11,10,14,.96);border-block:1px solid var(--ld);
  backdrop-filter:blur(12px);}
.nw-bar-in{display:flex;align-items:center;justify-content:space-between;
  gap:18px;padding-block:12px;}
.nw-cats{display:flex;align-items:center;gap:5px;flex:1;min-width:0;
  overflow-x:auto;scrollbar-width:none;}
.nw-cats::-webkit-scrollbar{display:none;}
.nw-cat{flex-shrink:0;padding:9px 17px;border-radius:9px;border:0;cursor:pointer;
  background:none;color:rgba(238,235,228,.66);
  font-family:var(--fh);font-size:12.5px;font-weight:600;white-space:nowrap;
  transition:background .26s,color .26s;}
.nw-cat:hover{color:#FFF;background:rgba(255,255,255,.05);}
.nw-cat.on{background:var(--gold);color:#1A1203;font-weight:700;
  box-shadow:0 6px 18px -8px rgba(232,169,60,.85);}

.nw-tools{display:flex;align-items:center;gap:14px;flex-shrink:0;}
.nw-sort{position:relative;display:flex;align-items:center;gap:8px;
  font-size:11.5px;color:var(--dim);}
.nw-sort select{appearance:none;-webkit-appearance:none;cursor:pointer;
  padding:8px 26px 8px 10px;border-radius:8px;
  background:rgba(255,255,255,.04);border:1px solid var(--ld);
  color:var(--paper);font-family:var(--fh);font-size:12px;font-weight:600;outline:none;}
.nw-sort select option{background:#13131B;}
.nw-sort>svg{position:absolute;right:9px;pointer-events:none;color:var(--gold);}

.nw-view{display:flex;gap:3px;padding:3px;border-radius:9px;
  background:rgba(255,255,255,.04);border:1px solid var(--ld);}
.nw-view button{display:grid;place-items:center;width:30px;height:28px;
  border:0;border-radius:6px;cursor:pointer;background:none;
  color:rgba(238,235,228,.5);transition:background .24s,color .24s;}
.nw-view button:hover{color:#FFF;}
.nw-view button.on{background:var(--gold);color:#1A1203;}

/* ══ BODY ══ */
.nw-body{padding:clamp(24px,3.4vw,40px) 0 clamp(56px,6.5vw,96px);
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.nw-shell{display:grid;grid-template-columns:minmax(0,1fr) 340px;
  gap:clamp(18px,2.2vw,30px);align-items:start;}
.nw-main{min-width:0;}

.nw-search{display:flex;align-items:center;gap:11px;margin-bottom:clamp(16px,2vw,22px);
  padding:12px 17px;border-radius:12px;
  background:rgba(0,0,0,.4);border:1px solid var(--ld);
  transition:border-color .28s,box-shadow .28s;}
.nw-search:focus-within{border-color:var(--gold);box-shadow:0 0 0 3px rgba(232,169,60,.1);}
.nw-search>svg{flex-shrink:0;color:var(--gold);}
.nw-search input{flex:1;min-width:0;border:0;background:none;outline:none;
  color:var(--paper);font-size:13.5px;font-family:var(--fh);}
.nw-search input::placeholder{color:#4E4B47;}
.nw-search button{flex-shrink:0;border:0;background:none;cursor:pointer;color:var(--gold);
  font-family:var(--fh);font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;}

/* ── featured ── */
.nw-lead{position:relative;display:block;overflow:hidden;border-radius:16px;
  min-height:clamp(280px,32vw,380px);
  border:1px solid var(--ld);background:#0F0E13;
  transition:transform .4s var(--ez),border-color .4s,box-shadow .4s;}
.nw-lead:hover{transform:translateY(-4px);border-color:rgba(232,169,60,.45);
  box-shadow:0 30px 64px -30px rgba(232,169,60,.45);}
.nw-lead-media{position:absolute;inset:0;}
.nw-lead-media img{width:100%;height:100%;object-fit:cover;display:block;
  transition:transform .7s var(--ez);}
.nw-lead:hover .nw-lead-media img{transform:scale(1.04);}
.nw-lead-scrim{position:absolute;inset:0;
  background:linear-gradient(94deg,rgba(9,8,12,.95) 0%,rgba(9,8,12,.8) 34%,rgba(9,8,12,.25) 62%,transparent 100%);}
.nw-feat{position:absolute;top:16px;left:16px;z-index:3;
  display:inline-flex;align-items:center;gap:7px;
  padding:7px 14px;border-radius:8px;background:var(--gold);color:#1A1203;
  font-size:9.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;
  box-shadow:0 8px 20px -8px rgba(232,169,60,.9);}
.nw-lead-txt{position:relative;z-index:2;display:flex;flex-direction:column;
  justify-content:center;height:100%;min-height:inherit;
  max-width:56%;padding:clamp(24px,3vw,40px);}
.nw-date{font-size:11.5px;font-weight:500;color:var(--dim);}
.nw-lead-txt h2{margin:10px 0 12px;font-size:clamp(1.3rem,2.3vw,1.85rem);font-weight:800;
  line-height:1.24;letter-spacing:-.025em;color:#FFF;}
.nw-lead-txt>p{margin:0 0 24px;font-size:13px;line-height:1.76;color:#A9A49C;}
.nw-lead-foot{display:flex;align-items:center;justify-content:space-between;
  gap:16px;flex-wrap:wrap;}
.nw-by{display:inline-flex;align-items:center;gap:10px;
  font-size:11.5px;font-weight:600;color:#B4B0A8;}
.nw-by b{display:grid;place-items:center;width:28px;height:28px;flex-shrink:0;
  border-radius:50%;font-size:12px;font-weight:800;color:#1A1203;
  background:linear-gradient(140deg,#FFD98A,#E8A93C 55%,#B8801F);}

.nw-more{display:inline-flex;align-items:center;gap:8px;
  font-size:12px;font-weight:700;letter-spacing:.03em;color:var(--gold);}
.nw-more svg{transition:transform .3s;}
.nw-lead:hover .nw-more svg,.nw-card:hover .nw-more svg{transform:translateX(4px);}
.nw-more.sm{font-size:11px;margin-top:auto;padding-top:14px;}

.nw-ph{display:block;width:100%;height:100%;
  background:
    radial-gradient(70% 90% at 30% 20%,rgba(232,169,60,.16),transparent 70%),
    linear-gradient(150deg,#1A1712,#0C0B0D);}

/* ── grid ── */
.nw-grid{display:grid;grid-template-columns:repeat(4,1fr);
  gap:clamp(12px,1.4vw,18px);margin-top:clamp(14px,1.8vw,22px);}
.nw-card{display:flex;flex-direction:column;overflow:hidden;border-radius:14px;
  background:linear-gradient(158deg,rgba(21,20,26,.9),rgba(12,11,15,.94));
  border:1px solid var(--ld);
  transition:transform .36s var(--ez),border-color .36s,box-shadow .36s;}
.nw-card:hover{transform:translateY(-5px);border-color:rgba(232,169,60,.45);
  box-shadow:0 22px 46px -24px rgba(232,169,60,.45);}
.nw-card-media{display:block;height:clamp(110px,10vw,132px);overflow:hidden;
  background:#0F0E13;flex-shrink:0;}
.nw-card-media img{width:100%;height:100%;object-fit:cover;display:block;
  filter:brightness(.85);transition:transform .6s var(--ez),filter .4s;}
.nw-card:hover .nw-card-media img{transform:scale(1.06);filter:brightness(1);}
.nw-card-txt{display:flex;flex-direction:column;flex:1;padding:15px 16px 17px;}
.nw-card-top{display:flex;align-items:center;justify-content:space-between;
  gap:8px;flex-wrap:wrap;margin-bottom:9px;}
.nw-tagx{padding:4px 9px;border-radius:5px;
  background:rgba(232,169,60,.12);border:1px solid rgba(232,169,60,.2);
  font-size:8.5px;font-weight:700;letter-spacing:.11em;text-transform:uppercase;
  color:var(--gold-lit);}
.nw-card-top .nw-date{font-size:10.5px;}
.nw-card-txt h3{margin:0 0 9px;font-size:13.5px;font-weight:700;
  line-height:1.42;letter-spacing:-.012em;color:#FFF;}
.nw-card-txt>p{margin:0;font-size:11.5px;line-height:1.68;color:var(--mute);}

/* list view */
.nw-grid.as-list{grid-template-columns:1fr;}
.nw-grid.as-list .nw-card{flex-direction:row;}
.nw-grid.as-list .nw-card-media{width:clamp(140px,18vw,220px);height:auto;}
.nw-grid.as-list .nw-card-txt{padding:18px 22px;}
.nw-grid.as-list .nw-card-txt h3{font-size:16px;}
.nw-grid.as-list .nw-card-txt>p{font-size:12.5px;}

/* ── load more ── */
.nw-load{display:flex;flex-direction:column;align-items:center;gap:11px;
  margin-top:clamp(26px,3vw,38px);}
.nw-load p{margin:0;font-size:11px;color:var(--dim);}

.nw-btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;
  padding:13px 26px;border-radius:9px;border:1.5px solid transparent;cursor:pointer;
  font-family:var(--fh);font-size:12.5px;font-weight:700;letter-spacing:.02em;
  transition:transform .3s,box-shadow .3s,background .3s,color .3s,border-color .3s;}
.nw-btn svg{transition:transform .3s;}
.nw-btn:hover svg{transform:translateX(3px);}
.nw-btn.gold{background:linear-gradient(135deg,#FFD98A,#E8A93C 52%,#C08420);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.8),inset 0 1px 0 rgba(255,255,255,.45);}
.nw-btn.gold:hover{transform:translateY(-2px);box-shadow:0 16px 34px -12px rgba(232,169,60,.95);}
.nw-btn.ghost{background:rgba(255,255,255,.04);border-color:var(--ld);color:var(--paper);}
.nw-btn.ghost:hover{border-color:var(--lg);color:var(--gold);background:rgba(232,169,60,.08);}
.nw-btn.line{background:none;border-color:rgba(232,169,60,.5);color:var(--gold);flex-shrink:0;}
.nw-btn.line:hover{background:var(--gold);border-color:var(--gold);color:#1A1203;}

/* ── promo strip ── */
.nw-promo{display:flex;align-items:center;gap:clamp(14px,1.8vw,22px);
  margin-top:clamp(20px,2.4vw,30px);padding:clamp(18px,2vw,24px);
  border-radius:14px;
  background:linear-gradient(120deg,rgba(34,27,14,.72),rgba(13,12,16,.9));
  border:1px solid var(--lg);}
.nw-promo-i{display:grid;place-items:center;width:48px;height:48px;flex-shrink:0;
  border-radius:12px;background:rgba(232,169,60,.13);
  border:1px solid rgba(232,169,60,.24);color:var(--gold);}
.nw-promo-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;}
.nw-promo-t b{font-size:14.5px;font-weight:700;letter-spacing:-.015em;color:#FFF;}
.nw-promo-t small{font-size:11.5px;line-height:1.65;color:var(--mute);}

/* ══ SIDEBAR ══ */
.nw-side{display:flex;flex-direction:column;gap:clamp(14px,1.6vw,18px);
  position:sticky;top:20px;}
.sb-card{padding:clamp(18px,2vw,22px);border-radius:14px;
  background:linear-gradient(158deg,rgba(21,20,26,.9),rgba(12,11,15,.94));
  border:1px solid var(--ld);}
.sb-head{display:flex;align-items:center;justify-content:space-between;
  gap:12px;margin-bottom:16px;}
.sb-head h3{display:flex;align-items:center;gap:9px;margin:0;
  font-size:13.5px;font-weight:700;letter-spacing:-.01em;color:#FFF;}
.sb-head h3 svg{color:var(--gold);}
.sb-live{display:inline-flex;align-items:center;gap:6px;
  font-size:9.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;
  color:var(--up);}
.sb-live i{width:5px;height:5px;border-radius:50%;background:var(--up);
  box-shadow:0 0 0 0 rgba(63,190,131,.75);animation:sbBlip 2.2s ease-out infinite;}
@keyframes sbBlip{70%{box-shadow:0 0 0 6px rgba(63,190,131,0)}100%{box-shadow:0 0 0 0 rgba(63,190,131,0)}}

.mk-tabs{display:flex;gap:3px;padding:3px;margin-bottom:14px;
  border-radius:9px;background:rgba(0,0,0,.4);border:1px solid var(--ld);}
.mk-tab{flex:1;padding:8px 6px;border:0;border-radius:6px;cursor:pointer;
  background:none;color:rgba(238,235,228,.55);
  font-family:var(--fh);font-size:11px;font-weight:600;
  transition:background .24s,color .24s;}
.mk-tab:hover{color:#FFF;}
.mk-tab.on{background:rgba(232,169,60,.15);color:var(--gold-lit);font-weight:700;}

.mk-list{list-style:none;margin:0;padding:0;}
.mk-list li{display:grid;grid-template-columns:1fr auto auto 56px;
  align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid var(--ld);}
.mk-list li:last-child{border-bottom:none;padding-bottom:0;}
.mk-sym{display:inline-flex;align-items:center;gap:9px;min-width:0;
  font-size:11.5px;font-weight:700;color:#FFF;letter-spacing:.01em;}
.mk-sym b{font-size:14px;font-weight:400;line-height:1;flex-shrink:0;}
.mk-px{font-size:11.5px;font-weight:600;color:var(--paper);
  font-variant-numeric:tabular-nums;}
.mk-ch{font-size:10.5px;font-weight:700;font-variant-numeric:tabular-nums;
  text-align:right;min-width:52px;}
.mk-ch.up{color:var(--up)}.mk-ch.dn{color:var(--dn)}.mk-ch.flat{color:var(--dim)}
.mk-spark{width:56px;height:18px;display:block;}
.mk-spark.flat{border-bottom:1px dashed rgba(255,255,255,.12);height:1px;
  align-self:center;}
.mk-note{margin:14px 0 0;font-size:9.5px;line-height:1.6;color:var(--dim);}

/* newsletter */
.sb-card.nl{background:linear-gradient(150deg,rgba(36,29,15,.7),rgba(13,12,16,.92));
  border-color:var(--lg);}
.nl-i{display:grid;place-items:center;width:44px;height:44px;margin-bottom:14px;
  border-radius:12px;background:rgba(232,169,60,.14);
  border:1px solid rgba(232,169,60,.24);color:var(--gold);}
.sb-card.nl h3{margin:0 0 8px;font-size:14.5px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.sb-card.nl>p{margin:0 0 16px;font-size:11.5px;line-height:1.68;color:var(--mute);}
.nl-row{display:flex;gap:7px;}
.nl-row input{flex:1;min-width:0;padding:11px 14px;border-radius:9px;
  background:rgba(0,0,0,.45);border:1px solid var(--ld);outline:none;
  color:var(--paper);font-family:var(--fh);font-size:12px;
  transition:border-color .26s;}
.nl-row input::placeholder{color:#4E4B47;}
.nl-row input:focus{border-color:var(--gold);}
.nl-row button{flex-shrink:0;padding:11px 18px;border:0;border-radius:9px;cursor:pointer;
  background:linear-gradient(135deg,#FFD98A,#E8A93C 55%,#C08420);color:#1A1203;
  font-family:var(--fh);font-size:12px;font-weight:700;
  transition:filter .26s,transform .26s;}
.nl-row button:hover:not(:disabled){filter:brightness(1.08);transform:translateY(-1px);}
.nl-row button:disabled{opacity:.6;cursor:default;}
.nl-err{display:block;margin-top:9px;font-size:10.5px;color:#E06B6B;}
.nl-ok{display:flex;align-items:center;gap:9px;margin:0;
  font-size:12.5px;font-weight:600;color:#4CC98A;}

/* trending */
.tp-wrap{display:flex;flex-wrap:wrap;gap:7px;}
.tp{padding:8px 14px;border-radius:8px;cursor:pointer;
  background:rgba(232,169,60,.09);border:1px solid rgba(232,169,60,.2);
  color:var(--gold-lit);font-family:var(--fh);font-size:11px;font-weight:600;
  transition:background .26s,border-color .26s,transform .26s,color .26s;}
.tp:hover{background:var(--gold);border-color:var(--gold);color:#1A1203;
  transform:translateY(-2px);}

/* ── states ── */
.nw-msg{max-width:420px;margin:clamp(24px,4vw,54px) auto;text-align:center;}
.nw-msg-i{display:grid;place-items:center;width:60px;height:60px;margin:0 auto 18px;
  border-radius:50%;color:var(--gold);
  background:rgba(232,169,60,.1);border:1px solid var(--lg);}
.nw-msg-i.err{color:#E06B6B;background:rgba(224,107,107,.09);border-color:rgba(224,107,107,.3);}
.nw-msg h3{margin:0 0 10px;font-size:1.1rem;font-weight:800;letter-spacing:-.02em;color:#FFF;}
.nw-msg p{margin:0 0 18px;font-size:13px;line-height:1.75;color:var(--mute);}

.nw-skel{border-radius:14px;height:200px;border:1px solid var(--ld);
  background:linear-gradient(90deg,rgba(255,255,255,.03),rgba(255,255,255,.07),rgba(255,255,255,.03));
  background-size:200% 100%;animation:nwShim 1.4s linear infinite;}
.nw-skel.lead{height:clamp(280px,32vw,380px);}
@keyframes nwShim{from{background-position:200% 0}to{background-position:-200% 0}}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:1180px){
  .nw-shell{grid-template-columns:1fr;}
  .nw-side{position:static;flex-direction:row;flex-wrap:wrap;}
  .nw-side>*{flex:1 1 300px;}
  .nw-grid{grid-template-columns:repeat(3,1fr);}
}
@media (max-width:900px){
  .nw-bar-in{flex-direction:column;align-items:stretch;gap:12px;}
  .nw-tools{justify-content:space-between;}
  .nw-lead-txt{max-width:none;}
  .nw-lead-scrim{background:linear-gradient(180deg,rgba(9,8,12,.5),rgba(9,8,12,.86) 45%,rgba(9,8,12,.96));}
  .nw-grid{grid-template-columns:repeat(2,1fr);}
  .nw-promo{flex-direction:column;align-items:flex-start;text-align:left;}
  .nw-promo .nw-btn{width:100%;}
}
@media (max-width:600px){
  .nw-grid{grid-template-columns:1fr;}
  .nw-grid.as-list .nw-card{flex-direction:column;}
  .nw-grid.as-list .nw-card-media{width:100%;height:150px;}
  .nw-hero{background-position:center;}
  .nw-lead{min-height:0;}
  .nw-lead-media{position:relative;height:180px;}
  .nw-lead-txt{height:auto;}
  .nw-side>*{flex:1 1 100%;}
  .nl-row{flex-direction:column;}
  .nl-row button{width:100%;}
  .mk-list li{grid-template-columns:1fr auto auto;}
  .mk-spark{display:none;}
}
@media (prefers-reduced-motion:reduce){
  .nw *{transition-duration:.01ms !important;animation:none !important;}
}
`;
