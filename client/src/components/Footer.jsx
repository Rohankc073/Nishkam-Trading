import { useState } from "react";
import { Link } from "react-router-dom";

const NAV = [
  {
    title: "Learn",
    links: [
      { to: "/free-learning", label: "Free Learning" },
      { to: "/our-algo", label: "Our Algo" },
      { to: "/news", label: "News" },
      { to: "/offers", label: "Offers" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/", label: "Home" },
      { to: "/sub-ib", label: "Sub IB" },
      { to: "/contact", label: "Contact" },
    ],
  },
  // {
  //   title: "Legal",
  //   links: [
  //     { to: "/risk-disclosure", label: "Risk Disclosure" },
  //     { to: "/terms", label: "Terms of Service" },
  //     { to: "/privacy", label: "Privacy Policy" },
  //     { to: "/refund", label: "Refund Policy" },
  //   ],
  // },
];

// TODO: real contact details
const CONTACT = [
  {
    icon: "M4 4h16v16H4zM4 6l8 6 8-6",
    label: "nishkamtraderrohit@gmail.com",
    href: "mailto:info@nishkamacademy.com",
  },
  {
    icon: "M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L17 13l4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3.5 5.2 2 2 0 0 1 5.5 3z",
    label: "+919660082686",
    href: "tel:+910000000000",
  },
  {
    icon: "M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    label: "India · United Arab Emirates",
    href: null,
  },
];

/* Official brand marks. TODO: real profile URLs. */
const SOCIAL = [
  {
    label: "Instagram",
    href: "https://instagram.com/nishkam.fx",
    cls: "ig",
    d: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.12 1.38C1.36 2.67.95 3.34.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.8.72 1.47 1.38 2.13.66.66 1.33 1.07 2.12 1.38.77.3 1.64.5 2.92.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.8-.31 1.47-.72 2.13-1.38.66-.66 1.07-1.33 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.31-.8-.72-1.47-1.38-2.13-.66-.66-1.33-1.07-2.13-1.38-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z",
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@nishkamtraderrohitjain?si=QhghxuUpWRUcofux",
    cls: "yt",
    d: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.87.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z",
  },
  {
    label: "Telegram",
    href: "https://t.me/Nishkamequityfx",
    cls: "tg",
    d: "M11.94 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.06 0zm4.97 7.22c.1 0 .32.02.46.14a.5.5 0 0 1 .17.33c.02.09.04.3.02.47-.18 1.9-.96 6.5-1.36 8.63-.17.9-.5 1.2-.82 1.23-.7.06-1.23-.46-1.9-.9-1.06-.7-1.66-1.13-2.68-1.8-1.19-.78-.42-1.21.26-1.91.17-.19 3.24-2.98 3.3-3.23.01-.03.02-.15-.05-.21s-.18-.04-.25-.03c-.1.03-1.8 1.14-5.06 3.35-.48.33-.91.49-1.3.48-.43 0-1.25-.24-1.87-.44-.75-.25-1.35-.38-1.3-.79.03-.22.33-.44.9-.66 3.5-1.53 5.83-2.53 7-3.02 3.33-1.38 4.02-1.62 4.48-1.63z",
  },
  {
    label: "WhatsApp",
    href: "https://whatsapp.com/channel/0029VbCxNPgBPzjeHCY4Ly2M",
    cls: "wa",
    d: "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.58-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z",
  },
];

/* paste your Apps Script deployment URL here */
const NEWSLETTER_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || "";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle");
  const [err, setErr] = useState("");
  const [openLegal, setOpenLegal] = useState(false);

  const submit = async () => {
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setErr("Enter a valid email address");
      return;
    }
    setErr("");
    setState("sending");
    try {
      if (NEWSLETTER_ENDPOINT) {
        await fetch(NEWSLETTER_ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          body: new URLSearchParams({ email: value, source: "footer" }),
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
    <footer className="ft">
      <style>{CSS}</style>
      <span className="ft-hair" aria-hidden="true" />

      {/* ── NEWSLETTER ── */}
      <div className="ft-nl-zone">
        <div className="ft-wrap">
          <div className="ft-nl">
            <span className="ft-nl-glow" aria-hidden="true" />
            <span className="ft-nl-grid" aria-hidden="true" />

            <div className="ft-nl-txt">
              <span className="ft-chip">Market notes</span>
              <h3>Weekly market notes, straight to your inbox</h3>
              <p>
                One email a week. Charts, levels and what we're watching —
                educational only.
              </p>
            </div>

            <div className="ft-nl-form">
              {state === "done" ? (
                <p className="ft-ok">
                  <svg
                    viewBox="0 0 24 24"
                    width="19"
                    height="19"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  You're on the list.
                </p>
              ) : (
                <>
                  <div className="ft-field">
                    <input
                      type="email"
                      value={email}
                      placeholder="name@email.com"
                      aria-label="Email address"
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErr("");
                      }}
                      onKeyDown={(e) => e.key === "Enter" && submit()}
                    />
                    <button onClick={submit} disabled={state === "sending"}>
                      {state === "sending" ? "Sending" : "Subscribe"}
                      <svg
                        viewBox="0 0 24 24"
                        width="15"
                        height="15"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      >
                        <path d="M5 12h13M12 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                  {err && <p className="ft-err">{err}</p>}
                  <p className="ft-fine">No spam. Unsubscribe in one click.</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── COLUMNS ── */}
      <div className="ft-wrap">
        <div className="ft-grid">
          <div className="ft-brand">
            <Link
              to="/"
              className="ft-logo"
              aria-label="Nishkam Trading Academy"
            >
              <img src="/logo12.webp" alt="Nishkam Trading Academy" />
            </Link>
            <p className="ft-blurb">
              A financial-market education platform founded by Rohit Jain. We
              provide practical learning in Indian stock markets, forex,
              technical analysis, risk management and trading psychology — to
              promote knowledge, discipline, transparency and responsible market
              participation.
            </p>

            <span className="ft-follow">Follow us</span>
            <div className="ft-soc">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={"ft-soc-i " + s.cls}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="19"
                    height="19"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {NAV.map((col) => (
            <nav className="ft-col" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to}>
                      <i aria-hidden="true" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="ft-col ft-contact">
            <h4>Get in touch</h4>
            <ul>
              {CONTACT.map((c) => (
                <li key={c.label}>
                  <span className="ft-ci">
                    <svg
                      viewBox="0 0 24 24"
                      width="15"
                      height="15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={c.icon} />
                    </svg>
                  </span>
                  {c.href ? (
                    <a href={c.href}>{c.label}</a>
                  ) : (
                    <span>{c.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── DISCLAIMER ── */}
      <div className="ft-wrap">
        <div className="ft-legal">
          <div className="ft-legal-h">
            <span className="ft-risk-i">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 9v4M12 17h.01M10.3 3.9L1.8 18.4A2 2 0 0 0 3.5 21.4h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
              </svg>
            </span>
            <strong>Website disclaimer &amp; risk warning</strong>
          </div>

          {/* TODO: have this reviewed by your compliance adviser */}
          <p className="ft-legal-lead">
            Nishkam Trading Academy is an educational platform. All courses,
            classes, research, market commentary, tools, strategies, examples
            and other content are provided solely for educational and
            informational purposes. Nothing available on this website should be
            considered investment advice, financial advice, portfolio-management
            advice, a recommendation, or a guarantee of returns.
          </p>

          <div className={"ft-legal-more" + (openLegal ? " on" : "")}>
            <div>
              <p>
                Trading and investing in stocks, forex, commodities,
                cryptocurrencies, futures, options, CFDs and other financial
                instruments involve substantial risk. Market participants may
                lose part or all of their invested capital. Past performance
                does not guarantee future results.
              </p>
              <p>
                Users should conduct independent research, evaluate their
                financial circumstances, understand the risks involved, and
                consult an appropriately qualified financial professional where
                required. Nishkam Trading Academy, its founder, mentors,
                employees, associates and partners shall not be responsible for
                any trading loss arising from decisions made using the
                educational information provided.
              </p>
              <p>
                Broker-related services, partnership benefits, commissions,
                offers and account eligibility are subject to the respective
                broker's official terms, jurisdictional restrictions, regulatory
                requirements and approval processes.
              </p>

              <div className="ft-warn">
                <strong>Risk warning</strong>
                <p>
                  Trading leveraged financial products carries a high level of
                  risk and may not be suitable for every individual. Never trade
                  using borrowed money or funds that you cannot afford to lose.
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="ft-legal-btn"
            aria-expanded={openLegal}
            onClick={() => setOpenLegal((o) => !o)}
          >
            {openLegal ? "Show less" : "Read the full disclaimer"}
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── BOTTOM ── */}
      <div className="ft-bot">
        <div className="ft-wrap ft-bot-in">
          <p>
            © {new Date().getFullYear()} Nishkam Trading Academy. All rights
            reserved.
          </p>
          <div className="ft-mini">
            <Link to="/terms">Terms</Link>
            <span aria-hidden="true">·</span>
            <Link to="/privacy">Privacy</Link>
            <span aria-hidden="true">·</span>
            <Link to="/refund">Refunds</Link>
          </div>
          <span className="ft-tagline">
            Learn <i>·</i> Trade <i>·</i> Grow
          </span>
        </div>
      </div>
    </footer>
  );
}

const CSS = `
.ft{
  --gold:#C9992A;--gold-lit:#F2D384;--gold-deep:#8A6614;
  --bg:#08080B;--bg-2:#0E0E14;--card:#13131B;
  --paper:#EEEBE4;--mute:#8E8A82;--dim:#66635D;
  --ld:rgba(255,255,255,.075);--lg:rgba(201,153,42,.26);
  --fh:'Sora',system-ui,sans-serif;
  --fb:'Manrope',system-ui,sans-serif;
  --ez:cubic-bezier(.2,.8,.2,1);
  position:relative;background:var(--bg);color:var(--paper);font-family:var(--fb);
}
.ft-wrap{max-width:1280px;margin:0 auto;padding:0 clamp(24px,5vw,60px);}
.ft-hair{position:absolute;top:0;left:0;right:0;height:1px;
  background:linear-gradient(90deg,transparent,rgba(201,153,42,.55) 22%,rgba(242,211,132,.9) 50%,rgba(201,153,42,.55) 78%,transparent);}

/* ── NEWSLETTER ── */
.ft-nl-zone{position:relative;padding:clamp(56px,6vw,80px) 0 0;
  background:linear-gradient(180deg,var(--bg-2),var(--bg));}
.ft-nl{position:relative;overflow:hidden;border-radius:24px;
  padding:clamp(38px,4.5vw,58px) clamp(30px,4vw,58px);
  background:linear-gradient(135deg,#16161F,#0F0F15);
  border:1px solid var(--lg);
  box-shadow:0 30px 70px -30px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.05);
  display:grid;grid-template-columns:1.15fr .85fr;
  gap:clamp(30px,4vw,60px);align-items:center;}
.ft-nl-glow{position:absolute;top:-60%;right:-14%;width:520px;height:520px;
  border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,rgba(201,153,42,.22),transparent 66%);filter:blur(60px);}
.ft-nl-grid{position:absolute;inset:0;pointer-events:none;opacity:.5;
  background-image:linear-gradient(var(--ld) 1px,transparent 1px),
    linear-gradient(90deg,var(--ld) 1px,transparent 1px);
  background-size:42px 42px;
  -webkit-mask-image:radial-gradient(600px 260px at 85% 0%,#000,transparent 75%);
          mask-image:radial-gradient(600px 260px at 85% 0%,#000,transparent 75%);}
.ft-nl-txt{position:relative;z-index:2;}
.ft-chip{display:inline-flex;align-items:center;gap:7px;padding:6px 15px;border-radius:100px;
  background:rgba(201,153,42,.13);border:1px solid var(--lg);
  font-size:11px;font-weight:700;letter-spacing:.01em;
  color:var(--gold-lit);margin-bottom:18px;}
.ft-chip::before{content:'';width:6px;height:6px;border-radius:50%;
  background:var(--gold-lit);box-shadow:0 0 8px 1px var(--gold-lit);}
.ft-nl h3{font-family:var(--fh);font-size:clamp(1.35rem,2.4vw,1.85rem);font-weight:700;
  letter-spacing:-.03em;line-height:1.24;margin:0 0 12px;color:#FFF;}
.ft-nl p{font-size:14.5px;line-height:1.72;color:var(--mute);margin:0;max-width:36ch;}

.ft-nl-form{position:relative;z-index:2;}
.ft-field{display:flex;gap:9px;padding:7px;border-radius:100px;
  background:rgba(0,0,0,.45);border:1px solid var(--ld);
  transition:border-color .28s,box-shadow .28s;}
.ft-field:focus-within{border-color:var(--gold);box-shadow:0 0 0 4px rgba(201,153,42,.11);}
.ft-field input{flex:1;min-width:0;height:48px;padding:0 20px;border:none;
  background:transparent;color:var(--paper);font-family:var(--fb);font-size:14.5px;outline:none;}
.ft-field input::placeholder{color:#56534E;}
.ft-field button{display:inline-flex;align-items:center;gap:8px;flex-shrink:0;
  height:48px;padding:0 26px;border-radius:100px;border:none;cursor:pointer;
  background:linear-gradient(135deg,#F2D384,#C9992A 52%,#A87C1C);color:#150E02;
  font-family:var(--fb);font-size:13.5px;font-weight:700;
  transition:transform .26s,box-shadow .26s,opacity .2s;
  box-shadow:0 8px 22px -8px rgba(201,153,42,.75);}
.ft-field button:hover:not(:disabled){transform:translateY(-1px);
  box-shadow:0 14px 30px -10px rgba(201,153,42,.95);}
.ft-field button:disabled{opacity:.6;cursor:default;}
.ft-field button svg{transition:transform .26s;}
.ft-field button:hover:not(:disabled) svg{transform:translateX(3px);}
.ft-err{margin:12px 0 0 20px;font-size:13px;color:#E06B6B;}
.ft-fine{margin:13px 0 0 20px !important;font-size:11.5px;color:var(--dim) !important;}
.ft-ok{display:flex;align-items:center;gap:11px;margin:0;
  font-size:15px;font-weight:600;color:#4CC98A !important;}

/* ── GRID ── */
.ft-grid{display:grid;
  grid-template-columns:minmax(260px,1.6fr) repeat(4,minmax(130px,1fr));
  gap:clamp(34px,3.5vw,54px);
  padding:clamp(58px,6vw,86px) 0 clamp(46px,5vw,64px);}

.ft-logo{display:inline-block;margin-bottom:22px;}
.ft-logo img{height:92px;width:auto;display:block;
  filter:drop-shadow(0 0 20px rgba(201,153,42,.22));transition:filter .3s;}
.ft-logo:hover img{filter:drop-shadow(0 0 28px rgba(201,153,42,.45));}
.ft-blurb{font-size:13.5px;line-height:1.82;color:var(--mute);margin:0 0 26px;max-width:320px;}
.ft-follow{display:block;margin-bottom:14px;font-size:10.5px;font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--dim);}

/* ── SOCIAL: real brand marks, brand colour in the glyph ── */
.ft-soc{display:flex;gap:11px;}
.ft-soc-i{position:relative;display:grid;place-items:center;
  width:46px;height:46px;border-radius:15px;
  background:linear-gradient(180deg,#17171F,#101016);
  border:1px solid var(--ld);
  box-shadow:0 12px 22px -12px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.04);
  transition:transform .32s var(--ez),box-shadow .32s,border-color .32s,background .32s;}
.ft-soc-i svg{transition:transform .32s var(--ez);}
.ft-soc-i:hover{transform:translateY(-4px);}
.ft-soc-i:hover svg{transform:scale(1.1);}

.ft-soc-i.ig{color:#E1306C;}
.ft-soc-i.ig:hover{border-color:rgba(214,36,159,.5);background:rgba(214,36,159,.09);
  box-shadow:0 14px 26px -12px rgba(214,36,159,.6);}
.ft-soc-i.yt{color:#FF3D3D;}
.ft-soc-i.yt:hover{border-color:rgba(255,61,61,.5);background:rgba(255,61,61,.09);
  box-shadow:0 14px 26px -12px rgba(255,61,61,.6);}
.ft-soc-i.tg{color:#26A5E4;}
.ft-soc-i.tg:hover{border-color:rgba(38,165,228,.5);background:rgba(38,165,228,.09);
  box-shadow:0 14px 26px -12px rgba(38,165,228,.6);}
.ft-soc-i.wa{color:#25D366;}
.ft-soc-i.wa:hover{border-color:rgba(37,211,102,.5);background:rgba(37,211,102,.09);
  box-shadow:0 14px 26px -12px rgba(37,211,102,.6);}

.ft-col h4{position:relative;font-family:var(--fh);font-size:12px;font-weight:700;
  letter-spacing:.02em;color:var(--gold-lit);margin:0 0 24px;
  padding-bottom:14px;border-bottom:1px solid var(--ld);}
.ft-col h4::after{content:'';position:absolute;left:0;bottom:-1px;
  width:26px;height:1px;background:var(--gold);}
.ft-col ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:14px;}
.ft-col a{display:inline-flex;align-items:center;gap:0;
  font-size:14.5px;font-weight:500;color:var(--mute);text-decoration:none;
  transition:color .25s,gap .25s;}
.ft-col a i{width:0;height:1px;background:var(--gold);
  transition:width .28s var(--ez);flex-shrink:0;}
.ft-col a:hover{color:var(--gold-lit);gap:8px;}
.ft-col a:hover i{width:12px;}

.ft-contact li{display:flex;align-items:center;gap:11px;font-size:14px;color:var(--mute);}
.ft-ci{display:grid;place-items:center;width:32px;height:32px;border-radius:10px;flex-shrink:0;
  background:rgba(201,153,42,.1);border:1px solid rgba(201,153,42,.16);
  color:var(--gold);transition:background .28s,color .28s;}
.ft-contact li:hover .ft-ci{background:var(--gold);color:#150E02;}
.ft-contact a{font-size:14px;color:var(--mute);text-decoration:none;transition:color .25s;}
.ft-contact a:hover{color:var(--gold-lit);}

/* ── DISCLAIMER ── */
.ft-legal{position:relative;overflow:hidden;padding:26px 30px;border-radius:16px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);
  margin-bottom:clamp(40px,4vw,56px);}
.ft-legal::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;
  background:linear-gradient(180deg,var(--gold-lit),transparent);}
.ft-legal-h{display:flex;align-items:center;gap:11px;margin-bottom:14px;}
.ft-risk-i{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;
  background:rgba(201,153,42,.13);color:var(--gold-lit);flex-shrink:0;}
.ft-legal strong{font-family:var(--fh);font-size:12px;font-weight:700;
  letter-spacing:.02em;color:var(--gold-lit);}
.ft-legal p{font-size:12.5px;line-height:1.92;color:var(--dim);
  margin:0 0 14px;max-width:1000px;}
.ft-legal p:last-child{margin-bottom:0;}

.ft-legal-more{display:grid;grid-template-rows:0fr;
  transition:grid-template-rows .45s var(--ez);}
.ft-legal-more.on{grid-template-rows:1fr;}
.ft-legal-more>div{overflow:hidden;}

.ft-warn{margin-top:18px;padding:16px 18px;border-radius:12px;
  background:rgba(201,153,42,.06);border:1px solid var(--lg);}
.ft-warn strong{display:block;margin-bottom:8px;font-size:11px;
  letter-spacing:.14em;text-transform:uppercase;}
.ft-warn p{margin:0;color:rgba(238,235,228,.55);}

.ft-legal-btn{display:inline-flex;align-items:center;gap:8px;margin-top:16px;
  padding:9px 18px;border-radius:100px;cursor:pointer;
  background:rgba(201,153,42,.09);border:1px solid rgba(201,153,42,.24);
  font-family:var(--fb);font-size:11.5px;font-weight:700;letter-spacing:.03em;
  color:var(--gold-lit);
  transition:background .26s,border-color .26s,color .26s;}
.ft-legal-btn:hover{background:rgba(201,153,42,.16);border-color:var(--gold);}
.ft-legal-btn svg{transition:transform .38s var(--ez);}
.ft-legal-btn[aria-expanded="true"] svg{transform:rotate(180deg);}

/* ── BOTTOM ── */
.ft-bot{border-top:1px solid var(--ld);background:#050507;}
.ft-bot-in{display:flex;align-items:center;justify-content:space-between;
  gap:18px;flex-wrap:wrap;padding-top:24px;padding-bottom:24px;}
.ft-bot p{font-size:13px;color:var(--dim);margin:0;}
.ft-mini{display:flex;align-items:center;gap:10px;font-size:12.5px;color:var(--dim);}
.ft-mini a{color:var(--dim);text-decoration:none;transition:color .25s;}
.ft-mini a:hover{color:var(--gold-lit);}
.ft-mini span{opacity:.4;}
.ft-tagline{font-size:11px;font-weight:700;letter-spacing:.08em;color:var(--gold-deep);}
.ft-tagline i{font-style:normal;opacity:.5;}

@media (max-width:1180px){
  .ft-grid{grid-template-columns:minmax(240px,1.4fr) repeat(2,1fr);gap:44px 40px;}
  .ft-contact{grid-column:2 / -1;}
}
@media (max-width:900px){
  .ft-nl{grid-template-columns:1fr;gap:28px;}
  .ft-grid{grid-template-columns:1fr 1fr;gap:44px 32px;}
  .ft-brand{grid-column:1 / -1;}
  .ft-blurb{max-width:520px;}
  .ft-contact{grid-column:auto;}
}
@media (max-width:560px){
  .ft-grid{grid-template-columns:1fr;gap:38px;padding-top:52px;}
  .ft-field{flex-direction:column;border-radius:20px;padding:9px;}
  .ft-field input{height:46px;}
  .ft-field button{width:100%;justify-content:center;}
  .ft-err,.ft-fine{margin-left:4px;}
  .ft-logo img{height:72px;}
  .ft-legal{padding:22px 20px;}
  .ft-legal-btn{width:100%;justify-content:center;}
  .ft-bot-in{flex-direction:column;justify-content:center;text-align:center;gap:14px;}
}
@media (prefers-reduced-motion:reduce){
  .ft *{transition-duration:.01ms !important;}
}
`;
