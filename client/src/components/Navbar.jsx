import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

/* ── logo files in client/public/ ── */
const LOGO_MARK = "/logo-mark.webp"; // emblem — navbar row
const LOGO_NAME = "/logo-name.webp"; // wordmark — navbar row
const LOGO_FULL = "/logo12.webp"; // full lockup — drawer + watermark

/* digits only — country code first, no + or spaces */
const WHATSAPP = "919660082686";
const WA_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent("Hi, I'd like to know more about Nishkam Trading Academy.")}`;

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/free-learning", label: "Free Learning" },
  { to: "/our-algo", label: "Our Algo" },
  { to: "/sub-ib", label: "Sub IB" },
  { to: "/news", label: "News" },
  { to: "/contact", label: "Contact" },
];

/* Official brand marks, brand colour in the glyph */
const SOCIALS = [
  {
    label: "Instagram",
    kind: "instagram",
    url: "https://www.instagram.com/nishkam.fx?stkn=cWI0NnVjZmpzZmp2&utm_source=qr",
    d: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.12 1.38C1.36 2.67.95 3.34.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.8.72 1.47 1.38 2.13.66.66 1.33 1.07 2.12 1.38.77.3 1.64.5 2.92.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.8-.31 1.47-.72 2.13-1.38.66-.66 1.07-1.33 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.31-.8-.72-1.47-1.38-2.13-.66-.66-1.33-1.07-2.13-1.38-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z",
  },
  {
    label: "YouTube",
    kind: "youtube",
    url: "https://www.youtube.com/@nishkamtraderrohitjain",
    d: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.87.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z",
  },
  {
    label: "Telegram",
    kind: "telegram",
    url: "https://t.me/Nishkamequityfx",
    d: "M11.94 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.06 0zm4.97 7.22c.1 0 .32.02.46.14a.5.5 0 0 1 .17.33c.02.09.04.3.02.47-.18 1.9-.96 6.5-1.36 8.63-.17.9-.5 1.2-.82 1.23-.7.06-1.23-.46-1.9-.9-1.06-.7-1.66-1.13-2.68-1.8-1.19-.78-.42-1.21.26-1.91.17-.19 3.24-2.98 3.3-3.23.01-.03.02-.15-.05-.21s-.18-.04-.25-.03c-.1.03-1.8 1.14-5.06 3.35-.48.33-.91.49-1.3.48-.43 0-1.25-.24-1.87-.44-.75-.25-1.35-.38-1.3-.79.03-.22.33-.44.9-.66 3.5-1.53 5.83-2.53 7-3.02 3.33-1.38 4.02-1.62 4.48-1.63z",
  },
  {
    label: "Facebook",
    kind: "facebook",
    url: "https://www.facebook.com/share/1DafgjS3kt/?mibextid=wwXIfr",
    d: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07z",
  },
];

const SYMBOLS = [
  {
    label: "XAU/USD",
    fx: "xau",
    invert: true,
    url: "https://www.tradingview.com/symbols/XAUUSD/",
  },
  {
    label: "EUR/USD",
    fx: "eur",
    invert: true,
    url: "https://www.tradingview.com/symbols/EURUSD/",
  },
  {
    label: "GBP/USD",
    fx: "gbp",
    invert: true,
    url: "https://www.tradingview.com/symbols/GBPUSD/",
  },
  {
    label: "USD/JPY",
    fx: "jpy",
    invert: false,
    url: "https://www.tradingview.com/symbols/USDJPY/",
  },
  {
    label: "BTC/USD",
    binance: "BTCUSDT",
    url: "https://www.tradingview.com/symbols/BTCUSD/",
  },
  {
    label: "ETH/USD",
    binance: "ETHUSDT",
    url: "https://www.tradingview.com/symbols/ETHUSD/",
  },
  {
    label: "USD/INR",
    fx: "inr",
    invert: false,
    url: "https://www.tradingview.com/symbols/USDINR/",
  },
];

const WA_PATH =
  "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.58-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z";

const ARROW_PATH = "M5 12h14M13 6l6 6-6 6";
const CHEV_PATH = "M6 9l6 6 6-6";

const fmt = (v) => {
  if (v == null || isNaN(v)) return "—";
  if (v >= 1000) return v.toLocaleString("en-US", { maximumFractionDigits: 2 });
  if (v >= 10) return v.toFixed(2);
  return v.toFixed(4);
};

function SocialRow({ size }) {
  const isLg = size === "lg";
  return (
    <div className="nb-socials">
      {SOCIALS.map((s) => (
        <a
          key={s.label}
          className={(isLg ? "nb-social lg " : "nb-social ") + s.kind}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          title={s.label}
        >
          <svg
            viewBox="0 0 24 24"
            width={isLg ? 19 : 16}
            height={isLg ? 19 : 16}
            fill="currentColor"
            aria-hidden="true"
          >
            <path d={s.d} />
          </svg>
        </a>
      ))}
    </div>
  );
}

function WhatsAppButton({ lg }) {
  return (
    <a
      className={lg ? "nb-wa lg" : "nb-wa"}
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg
        viewBox="0 0 24 24"
        width={lg ? 18 : 17}
        height={lg ? 18 : 17}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d={WA_PATH} />
      </svg>
      <span>{lg ? "WhatsApp us" : "WhatsApp"}</span>
    </a>
  );
}

function Ticker() {
  const [quotes, setQuotes] = useState({});
  const [paused, setPaused] = useState(false);
  const lastPx = useRef({});

  useEffect(() => {
    let alive = true;

    const apply = (label, price, chg) => {
      if (!alive) return;
      lastPx.current[label] = price;
      setQuotes((q) => ({ ...q, [label]: { price, chg } }));
    };

    const poll = async () => {
      const crypto = SYMBOLS.filter((s) => s.binance);
      if (crypto.length) {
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
      }

      const fx = SYMBOLS.filter((s) => s.fx);
      if (fx.length) {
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
      }
    };

    poll();
    const id = setInterval(() => {
      if (!document.hidden) poll();
    }, 12000);

    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  const row = (key) =>
    SYMBOLS.map((s) => {
      const q = quotes[s.label];
      const up = q && q.chg > 0.0001;
      const dn = q && q.chg < -0.0001;
      return (
        <a
          className="tk"
          key={`${key}-${s.label}`}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${s.label} on TradingView`}
        >
          <span className="tk-pair">{s.label}</span>
          <span className="tk-px">{q ? fmt(q.price) : "…"}</span>
          <span className={"tk-ch " + (up ? "up" : dn ? "dn" : "flat")}>
            {q
              ? `${up ? "▲" : dn ? "▼" : "•"} ${Math.abs(q.chg).toFixed(2)}%`
              : "•"}
          </span>
        </a>
      );
    });

  return (
    <div
      className="tkbar"
      aria-label="Live market prices"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span className="tk-live">
        <i />
        Live markets
      </span>
      <div className="tk-win">
        <div className={"tk-track" + (paused ? " paused" : "")}>
          {row("a")}
          {row("b")}
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // rAF-throttled scroll listener with hysteresis (enter at 24px, exit at 6px)
  // so the header's own height change can't flip the state back and forth.
  useEffect(() => {
    let ticking = false;
    let isScrolled = false;

    const evaluate = () => {
      const y = window.scrollY;
      if (!isScrolled && y > 24) {
        isScrolled = true;
        setScrolled(true);
      } else if (isScrolled && y < 6) {
        isScrolled = false;
        setScrolled(false);
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(evaluate);
        ticking = true;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <style>{CSS}</style>

      <header className={"nb" + (scrolled ? " sm" : "")}>
        <Ticker />

        <div className="nb-row">
          <div className="nb-in">
            <Link
              to="/"
              className="nb-logo"
              aria-label="Nishkam Trading Academy"
            >
              <span className="nb-logo-scale">
                <img className="nb-mark" src={LOGO_MARK} alt="" />
                <img
                  className="nb-name"
                  src={LOGO_NAME}
                  alt="Nishkam Trading Academy"
                />
              </span>
            </Link>

            <nav className="nb-nav">
              {LINKS.map((l) =>
                l.kids ? (
                  <div className="nb-drop" key={l.to}>
                    <NavLink
                      to={l.to}
                      className={({ isActive }) =>
                        "nb-drop-t" + (isActive ? " active" : "")
                      }
                    >
                      {l.label}
                      <svg
                        viewBox="0 0 24 24"
                        width="13"
                        height="13"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d={CHEV_PATH} />
                      </svg>
                    </NavLink>

                    <div className="nb-pop">
                      <span className="nb-pop-arrow" aria-hidden="true" />
                      {l.kids.map((k) => (
                        <NavLink
                          key={k.to}
                          to={k.to}
                          className={({ isActive }) =>
                            "nb-pop-i" + (isActive ? " active" : "")
                          }
                        >
                          <b>{k.label}</b>
                          <small>{k.d}</small>
                        </NavLink>
                      ))}
                    </div>
                  </div>
                ) : (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === "/"}
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    {l.label}
                  </NavLink>
                ),
              )}
            </nav>

            <div className="nb-right">
              <SocialRow />
              <span className="nb-div" aria-hidden="true" />
              <WhatsAppButton />
              <Link to="/offers" className="nb-btn">
                Offers
              </Link>

              <button
                className={"nb-burger" + (open ? " open" : "")}
                onClick={() => setOpen(!open)}
                aria-label="Toggle menu"
                aria-expanded={open}
              >
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={"nb-menu" + (open ? " on" : "")} aria-hidden={!open}>
        <Link
          to="/"
          className="nb-menu-logo"
          onClick={() => setOpen(false)}
          aria-label="Nishkam Trading Academy"
        >
          <img src={LOGO_FULL} alt="Nishkam Trading Academy" />
        </Link>

        <button
          className="nb-menu-x"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <nav className="nb-menu-nav">
          {LINKS.map((l, i) => (
            <div className="nb-mi" key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === "/"}
                style={{ transitionDelay: open ? `${140 + i * 60}ms` : "0ms" }}
              >
                <span className="mi-group">
                  <span className="mi">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ml">{l.label}</span>
                </span>
                <svg
                  className="nav-arrow"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={ARROW_PATH} />
                </svg>
              </NavLink>

              {l.kids && (
                <div
                  className="nb-msub"
                  style={{
                    transitionDelay: open ? `${200 + i * 60}ms` : "0ms",
                  }}
                >
                  {l.kids.map((k) => (
                    <NavLink
                      key={k.to}
                      to={k.to}
                      className={({ isActive }) =>
                        "nb-msub-i" + (isActive ? " active" : "")
                      }
                    >
                      <i aria-hidden="true" />
                      {k.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="nb-menu-foot">
          <div className="nb-menu-cta">
            <Link to="/offers" className="nb-btn lg">
              View offers
            </Link>
            <WhatsAppButton lg />
          </div>

          <div className="nb-menu-socials">
            <span>Follow us</span>
            <SocialRow size="lg" />
          </div>

          <p>Learn · Trade · Grow</p>
        </div>
      </div>
    </>
  );
}

const CSS = `
.nb{
  --g1:#F7E3A1;--g2:#E3B84B;--g3:#D4A02A;--g4:#A9761A;
  --void:#07070A;--paper:#F5F3ED;--mute:#8B8781;
  --wa:#25D366;--wa-2:#1DA851;
  --ld:rgba(255,255,255,.07);--lg:rgba(212,160,42,.24);
  --up:#3FBE83;--dn:#D96060;
  --ez:cubic-bezier(.22,.7,.3,1);
  --fh:'Montserrat',system-ui,sans-serif;
  position:sticky;top:0;z-index:999;font-family:var(--fh);
  overflow-anchor:none;
}

/* ══ TICKER ══ */
.tkbar{display:flex;align-items:center;height:34px;overflow:hidden;
  background:#050507;border-bottom:1px solid var(--ld);}
.tk-live{display:inline-flex;align-items:center;gap:7px;flex-shrink:0;height:100%;
  padding:0 16px;background:rgba(212,160,42,.08);border-right:1px solid var(--lg);
  font-size:9.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--g2);}
.tk-live i{width:5px;height:5px;border-radius:50%;background:var(--up);
  box-shadow:0 0 0 0 rgba(63,190,131,.75);animation:blip 2.2s ease-out infinite;}
@keyframes blip{70%{box-shadow:0 0 0 6px rgba(63,190,131,0)}100%{box-shadow:0 0 0 0 rgba(63,190,131,0)}}
.tk-win{position:relative;flex:1;overflow:hidden;height:100%;}
.tk-win::after{content:'';position:absolute;top:0;bottom:0;right:0;width:70px;z-index:2;
  pointer-events:none;background:linear-gradient(-90deg,#050507,transparent);}
.tk-track{display:flex;align-items:center;gap:22px;width:max-content;height:100%;
  padding-left:20px;animation:roll 58s linear infinite;will-change:transform;}
.tk-track.paused{animation-play-state:paused;}
@keyframes roll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.tk{display:inline-flex;align-items:center;gap:7px;white-space:nowrap;font-size:11px;
  text-decoration:none;padding:4px 9px;border-radius:6px;
  transition:background .22s,transform .22s;}
.tk:hover{background:rgba(212,160,42,.12);transform:translateY(-1px);}
.tk-pair{font-weight:700;color:#FFF;letter-spacing:.03em;}
.tk-px{color:var(--g2);font-weight:600;font-variant-numeric:tabular-nums;}
.tk-ch{font-weight:700;font-size:10.5px;font-variant-numeric:tabular-nums;}
.tk-ch.up{color:var(--up)}.tk-ch.dn{color:var(--dn)}.tk-ch.flat{color:var(--mute)}

/* ══ NAV ROW ══ */
.nb-row{position:relative;background:transparent;
  border-bottom:1px solid transparent;
  transition:border-color .4s var(--ez);isolation:isolate;}
.nb-row::before{content:'';position:absolute;inset:0;
  background:rgba(7,7,10,.94);
  backdrop-filter:blur(20px) saturate(1.3);
  -webkit-backdrop-filter:blur(20px) saturate(1.3);
  opacity:0;transition:opacity .4s var(--ez);
  z-index:-1;pointer-events:none;will-change:opacity;}
.nb.sm .nb-row{border-bottom-color:var(--ld);}
.nb.sm .nb-row::before{opacity:1;}
.nb.sm .nb-row::after{content:'';position:absolute;left:0;right:0;bottom:-1px;height:1px;z-index:1;
  background:linear-gradient(90deg,transparent,rgba(212,160,42,.45) 35%,rgba(247,227,161,.65) 50%,rgba(212,160,42,.45) 65%,transparent);}

.nb-in{position:relative;z-index:1;max-width:1440px;margin:0 auto;padding:0 clamp(18px,3vw,44px);
  height:104px;display:flex;align-items:center;gap:clamp(14px,2vw,34px);
  transition:height .4s var(--ez);}
.nb.sm .nb-in{height:84px;}

/* ── split logo ── */
.nb-logo{flex-shrink:0;display:inline-flex;align-items:center;
  text-decoration:none;transition:opacity .25s;}
.nb-logo:hover{opacity:.9;}
.nb-logo-scale{display:inline-flex;align-items:center;gap:14px;
  transform-origin:left center;transition:transform .4s var(--ez);will-change:transform;}
.nb.sm .nb-logo-scale{transform:scale(.8);}
.nb-mark{height:78px;width:auto;display:block;
  filter:drop-shadow(0 0 14px rgba(212,160,42,.24));}
.nb-name{height:42px;width:auto;display:block;}
.nb-logo:hover .nb-mark{filter:drop-shadow(0 0 22px rgba(212,160,42,.5));}

/* ── links ── */
.nb-nav{display:flex;align-items:center;gap:clamp(6px,1vw,18px);flex:1;justify-content:center;}
.nb-nav>a{position:relative;padding:9px 12px;border-radius:8px;
  font-size:14px;font-weight:600;letter-spacing:.005em;
  color:rgba(255,255,255,.82);text-decoration:none;white-space:nowrap;
  transition:color .26s,background .26s;}
.nb-nav>a::after{content:'';position:absolute;left:12px;right:12px;bottom:3px;height:2px;
  border-radius:2px;background:linear-gradient(90deg,var(--g4),var(--g1),var(--g3));
  transform:scaleX(0);transform-origin:right;transition:transform .34s var(--ez);}
.nb-nav>a:hover{color:#FFF;background:rgba(255,255,255,.045);}
.nb-nav>a:hover::after{transform:scaleX(1);transform-origin:left;}
.nb-nav>a.active{color:var(--g1);}
.nb-nav>a.active::after{transform:scaleX(1);}

/* ── dropdown ── */
.nb-drop{position:relative;}
.nb-drop-t{position:relative;display:inline-flex;align-items:center;gap:6px;
  padding:9px 12px;border-radius:8px;
  font-size:14px;font-weight:600;letter-spacing:.005em;
  color:rgba(255,255,255,.82);text-decoration:none;white-space:nowrap;
  transition:color .26s,background .26s;}
.nb-drop-t svg{transition:transform .3s var(--ez);opacity:.6;}
.nb-drop-t::after{content:'';position:absolute;left:12px;right:12px;bottom:3px;height:2px;
  border-radius:2px;background:linear-gradient(90deg,var(--g4),var(--g1),var(--g3));
  transform:scaleX(0);transform-origin:right;transition:transform .34s var(--ez);}
.nb-drop:hover .nb-drop-t{color:#FFF;background:rgba(255,255,255,.045);}
.nb-drop:hover .nb-drop-t::after{transform:scaleX(1);transform-origin:left;}
.nb-drop:hover .nb-drop-t svg{transform:rotate(180deg);opacity:1;}
.nb-drop-t.active{color:var(--g1);}
.nb-drop-t.active::after{transform:scaleX(1);}

.nb-pop{position:absolute;top:100%;left:50%;z-index:60;
  min-width:262px;padding:8px;margin-top:10px;border-radius:16px;
  background:linear-gradient(158deg,#16151C,#0D0C11);
  border:1px solid var(--lg);
  box-shadow:0 30px 60px -28px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.05);
  opacity:0;visibility:hidden;transform:translate(-50%,-8px);
  transition:opacity .28s var(--ez),transform .28s var(--ez),visibility .28s;}
.nb-drop:hover .nb-pop,.nb-drop:focus-within .nb-pop{
  opacity:1;visibility:visible;transform:translate(-50%,0);}
.nb-pop::before{content:'';position:absolute;left:0;right:0;top:-14px;height:14px;}
.nb-pop-arrow{position:absolute;top:-5px;left:50%;width:9px;height:9px;
  transform:translateX(-50%) rotate(45deg);
  background:#16151C;border-left:1px solid var(--lg);border-top:1px solid var(--lg);}
.nb-pop-i{display:flex;flex-direction:column;gap:3px;
  padding:11px 14px;border-radius:11px;text-decoration:none;
  transition:background .24s,transform .24s;}
.nb-pop-i b{font-size:13.5px;font-weight:700;letter-spacing:-.01em;color:#FFF;transition:color .24s;}
.nb-pop-i small{font-size:11px;color:var(--mute);transition:color .24s;}
.nb-pop-i:hover{background:rgba(212,160,42,.1);transform:translateX(3px);}
.nb-pop-i:hover b{color:var(--g1);}
.nb-pop-i.active{background:rgba(212,160,42,.13);}
.nb-pop-i.active b{color:var(--g2);}

.nb-right{display:flex;align-items:center;gap:10px;flex-shrink:0;}

/* ── socials ── */
.nb-socials{display:flex;align-items:center;gap:8px;}
.nb-social{display:grid;place-items:center;width:36px;height:36px;border-radius:11px;
  flex-shrink:0;background:rgba(255,255,255,.04);border:1px solid var(--ld);
  text-decoration:none;
  transition:transform .3s var(--ez),border-color .3s,background .3s,box-shadow .3s;}
.nb-social svg{transition:transform .3s var(--ez);}
.nb-social:hover{transform:translateY(-3px);}
.nb-social:hover svg{transform:scale(1.1);}
.nb-social.lg{width:46px;height:46px;border-radius:14px;}

.nb-social.instagram{color:#E1306C;}
.nb-social.instagram:hover{border-color:rgba(214,36,159,.5);background:rgba(214,36,159,.1);
  box-shadow:0 12px 22px -12px rgba(214,36,159,.7);}
.nb-social.youtube{color:#FF0000;}
.nb-social.youtube:hover{border-color:rgba(255,0,0,.5);background:rgba(255,0,0,.1);
  box-shadow:0 12px 22px -12px rgba(255,0,0,.7);}
.nb-social.telegram{color:#26A5E4;}
.nb-social.telegram:hover{border-color:rgba(38,165,228,.5);background:rgba(38,165,228,.1);
  box-shadow:0 12px 22px -12px rgba(38,165,228,.7);}
.nb-social.facebook{color:#2F80F2;}
.nb-social.facebook:hover{border-color:rgba(47,128,242,.5);background:rgba(47,128,242,.1);
  box-shadow:0 12px 22px -12px rgba(47,128,242,.7);}

.nb-div{width:1px;height:22px;flex-shrink:0;
  background:linear-gradient(180deg,transparent,var(--ld) 30%,var(--ld) 70%,transparent);}

/* ── WhatsApp pill ── */
.nb-wa{position:relative;overflow:hidden;isolation:isolate;
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  padding:11px 20px;border-radius:100px;text-decoration:none;
  background:linear-gradient(135deg,var(--wa),var(--wa-2));color:#FFF;
  font-size:12.5px;font-weight:700;letter-spacing:.03em;white-space:nowrap;
  box-shadow:0 8px 20px -10px rgba(37,211,102,.8);
  transition:transform .3s,box-shadow .3s,filter .3s;}
.nb-wa::before{content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.55) 50%,transparent 60%);
  transform:translateX(-130%);transition:transform .85s var(--ez);}
.nb-wa:hover{transform:translateY(-2px);filter:brightness(1.08);
  box-shadow:0 14px 30px -12px rgba(37,211,102,.95);}
.nb-wa:hover::before{transform:translateX(130%);}
.nb-wa svg{flex-shrink:0;}
.nb-wa.lg{flex:1;padding:15px 26px;font-size:13.5px;}

/* ── gold button ── */
.nb-btn{position:relative;overflow:hidden;isolation:isolate;
  display:inline-flex;align-items:center;justify-content:center;
  padding:11px 26px;border-radius:100px;
  background:linear-gradient(135deg,#F7E3A1,#E3B84B 34%,#D4A02A 70%,#A9761A);
  color:#241902;font-size:12.5px;font-weight:700;letter-spacing:.05em;
  text-decoration:none;white-space:nowrap;
  box-shadow:0 8px 20px -10px rgba(212,160,42,.85),inset 0 1px 0 rgba(255,255,255,.55);
  transition:transform .3s,box-shadow .3s;}
.nb-btn::before{content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.75) 50%,transparent 62%);
  transform:translateX(-130%);transition:transform .85s var(--ez);}
.nb-btn:hover{transform:translateY(-2px);
  box-shadow:0 14px 30px -12px rgba(212,160,42,1),inset 0 1px 0 rgba(255,255,255,.6);}
.nb-btn:hover::before{transform:translateX(130%);}
.nb-btn.lg{flex:1;padding:15px 26px;font-size:13.5px;}

.nb-burger{display:none;flex-direction:column;justify-content:center;gap:6px;
  width:40px;height:40px;padding:0 9px;cursor:pointer;background:none;border:0;}
.nb-burger span{display:block;height:2px;border-radius:2px;background:#FFF;
  transition:transform .34s var(--ez),width .3s,background .25s;}
.nb-burger span:first-child{width:100%;}
.nb-burger span:last-child{width:64%;align-self:flex-end;background:var(--g2);}
.nb-burger.open span:first-child{transform:translateY(4px) rotate(45deg);}
.nb-burger.open span:last-child{width:100%;transform:translateY(-4px) rotate(-45deg);background:#FFF;}

/* ══ FULL-SCREEN MENU ══ */
.nb-menu{position:fixed;inset:0;z-index:1001;
  display:flex;flex-direction:column;justify-content:center;
  padding:clamp(28px,6vw,72px);
  background:linear-gradient(160deg,#0E0E14,#07070A 60%);
  clip-path:circle(0% at calc(100% - 46px) 96px);
  transition:clip-path .62s cubic-bezier(.76,0,.24,1);
  pointer-events:none;overflow-y:auto;}
.nb-menu.on{clip-path:circle(150% at calc(100% - 46px) 96px);pointer-events:auto;}
.nb-menu::before{content:'';position:absolute;bottom:-16%;left:-12%;
  width:520px;height:520px;border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(212,160,42,.16),transparent 68%);filter:blur(60px);}
.nb-menu::after{content:'';position:absolute;top:50%;right:-14%;transform:translateY(-50%) rotate(-6deg);
  width:56vmin;height:56vmin;pointer-events:none;z-index:0;
  background:url(${LOGO_FULL}) center/contain no-repeat;opacity:.09;}

.nb-menu-logo{position:absolute;z-index:2;
  top:clamp(22px,3vw,34px);left:clamp(22px,3vw,40px);
  display:inline-block;text-decoration:none;
  opacity:0;transform:translateY(-10px);
  transition:opacity .5s .1s,transform .5s .1s;}
.nb-menu.on .nb-menu-logo{opacity:1;transform:none;}
.nb-menu-logo img{height:clamp(46px,5vw,62px);width:auto;display:block;
  filter:drop-shadow(0 0 16px rgba(212,160,42,.3));}

.nb-menu-x{position:absolute;z-index:2;
  top:clamp(22px,3vw,34px);right:clamp(22px,3vw,40px);
  display:grid;place-items:center;width:46px;height:46px;border-radius:50%;
  background:rgba(255,255,255,.05);border:1px solid var(--ld);color:#FFF;
  cursor:pointer;transition:background .25s,transform .35s,border-color .25s;}
.nb-menu-x:hover{background:rgba(212,160,42,.14);border-color:var(--lg);transform:rotate(90deg);}

.nb-menu-nav{position:relative;z-index:1;display:flex;flex-direction:column;max-width:640px;}
.nb-mi{display:flex;flex-direction:column;}
.nb-menu-nav a{position:relative;display:flex;align-items:center;
  justify-content:space-between;gap:16px;
  padding:clamp(10px,1.4vw,16px) 2px;
  border-top:1px solid var(--ld);text-decoration:none;
  opacity:0;transform:translateY(24px);
  transition:opacity .5s,transform .5s,border-color .3s;}
.nb-mi:first-child>a{border-top:none;}
.nb-menu.on .nb-menu-nav a{opacity:1;transform:none;}
.nb-menu-nav a:hover{border-color:rgba(212,160,42,.3);}
.mi-group{display:flex;align-items:baseline;gap:16px;min-width:0;}
.mi{font-size:11px;font-weight:600;letter-spacing:.14em;color:var(--g4);flex-shrink:0;}
.ml{font-size:clamp(1.4rem,4vw,2.5rem);font-weight:700;letter-spacing:-.03em;
  color:rgba(255,255,255,.72);transition:color .28s;}
.nb-menu-nav a:hover .ml{
  background:linear-gradient(96deg,#A9761A,#D4A02A 30%,#F7E3A1 55%,#D4A02A 80%,#A9761A);
  -webkit-background-clip:text;background-clip:text;color:transparent;}
.nb-menu-nav a.active .ml{color:var(--g2);}
.nav-arrow{flex-shrink:0;color:var(--g3);opacity:0;transform:translateX(-6px);
  transition:opacity .3s,transform .3s;}
.nb-menu-nav a:hover .nav-arrow,.nb-menu-nav a.active .nav-arrow{opacity:1;transform:translateX(0);}

.nb-msub{display:flex;flex-direction:column;gap:2px;
  padding:2px 0 10px 46px;opacity:0;transform:translateY(14px);
  transition:opacity .5s,transform .5s;}
.nb-menu.on .nb-msub{opacity:1;transform:none;}
.nb-msub-i{display:inline-flex !important;align-items:center;gap:11px;
  padding:7px 0 !important;border-top:none !important;
  justify-content:flex-start !important;
  font-size:clamp(13px,1.6vw,15px);font-weight:600;color:rgba(255,255,255,.5);
  opacity:1 !important;transform:none !important;
  transition:color .26s,gap .26s;}
.nb-msub-i i{width:14px;height:1px;background:var(--g4);flex-shrink:0;
  transition:width .26s,background .26s;}
.nb-msub-i:hover{color:var(--g1);gap:14px;}
.nb-msub-i:hover i{width:20px;background:var(--g2);}
.nb-msub-i.active{color:var(--g2);}
.nb-msub-i.active i{background:var(--g2);}

.nb-menu-foot{position:relative;z-index:1;margin-top:clamp(22px,3.4vw,38px);max-width:640px;}
.nb-menu-cta{display:flex;align-items:stretch;gap:12px;}
.nb-menu-foot p{margin:16px 0 0;font-size:10px;font-weight:700;
  letter-spacing:.26em;text-transform:uppercase;
  background:linear-gradient(96deg,#A9761A,#D4A02A 40%,#F7E3A1 60%,#D4A02A 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent;}

.nb-menu-socials{display:flex;align-items:center;justify-content:space-between;
  gap:14px;margin-top:20px;padding-top:18px;border-top:1px solid var(--ld);}
.nb-menu-socials>span{font-size:10px;font-weight:700;letter-spacing:.22em;
  text-transform:uppercase;color:var(--g4);flex-shrink:0;}
.nb-menu-socials .nb-socials{gap:10px;}

@media (max-width:1360px){
  .nb-nav{gap:4px;}
  .nb-nav>a,.nb-drop-t{font-size:13px;padding:9px 9px;}
  .nb-nav>a::after,.nb-drop-t::after{left:9px;right:9px;}
  .nb-wa span{display:none;}
  .nb-wa{padding:11px;border-radius:50%;}
  .nb-socials{gap:6px;}
  .nb-social{width:34px;height:34px;}
}
@media (max-width:1150px){
  .nb-nav{display:none;}
  .nb-burger{display:flex;}
  .nb-right{margin-left:auto;}
  .nb-right>.nb-socials,.nb-div{display:none;}
  .nb-wa span{display:inline;}
  .nb-wa{padding:11px 20px;border-radius:100px;}
}
@media (max-width:640px){
  .nb-in{height:82px;padding:0 16px;gap:10px;}
  .nb.sm .nb-in{height:70px;}
  .nb-mark{height:58px;}
  .nb-name{height:30px;}
  .nb.sm .nb-logo-scale{transform:scale(.84);}
  .nb-logo-scale{gap:10px;}
  .nb-wa span{display:none;}
  .nb-wa{padding:10px;border-radius:50%;}
  .nb-wa.lg{border-radius:100px;padding:14px 20px;}
  .nb-wa.lg span{display:inline;}
  .nb-btn{padding:10px 18px;font-size:11.5px;}
  .tkbar{height:30px;}
  .tk-live{padding:0 11px;font-size:8.5px;letter-spacing:.14em;}
  .nb-menu{clip-path:circle(0% at calc(100% - 36px) 76px);padding:96px 22px 32px;
    justify-content:flex-start;}
  .nb-menu.on{clip-path:circle(150% at calc(100% - 36px) 76px);}
  .nb-menu-logo{top:18px;left:18px;}
  .nb-menu-x{top:18px;right:18px;width:40px;height:40px;}
  .nb-msub{padding-left:38px;}
  .nb-menu-cta{flex-direction:column;}
  .nb-menu-foot .nb-btn.lg,.nb-menu-foot .nb-wa.lg{width:100%;flex:none;}
  .nb-menu-socials .nb-social.lg{width:42px;height:42px;}
}
@media (max-width:420px){
  .nb-name{display:none;}
  .nb-mark{height:52px;}
}
@media (prefers-reduced-motion:reduce){
  .tk-track,.tk-live i{animation:none;}
  .nb-menu{transition:opacity .2s;clip-path:none;opacity:0;visibility:hidden;}
  .nb-menu.on{opacity:1;visibility:visible;}
  .nb-menu-nav a,.nb-menu-logo,.nb-msub{opacity:1;transform:none;}
  .nb *{transition-duration:.01ms !important;}
}
`;
