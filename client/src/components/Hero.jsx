import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const BG_SRC = "/hero-bg.webp";
const PORTRAIT_SRC = "/hero-portrait.webp";

/* registration form */
const REGISTER_URL = "https://surveyheart.com/form/6ab5204240f4070ec1f080d6";

const STATS = [
  {
    icon: "M8 21h8M12 17v4M6 3h12v5a6 6 0 0 1-12 0zM6 5H3.5A2.5 2.5 0 0 0 6 9.5M18 5h2.5A2.5 2.5 0 0 1 18 9.5",
    v: "10+",
    l: "Years of\nTrading Experience",
  },
  {
    icon: "M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M22 20v-1.5a4 4 0 0 0-3-3.9",
    v: "5,000+",
    l: "Students\nTrained",
  },
  {
    icon: "M3 3v18h18M7 15l3.5-4 3 2.5L21 7",
    v: "50+",
    l: "Trading\nStrategies",
  },
  {
    icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9",
    v: "100+",
    l: "Market\nSessions",
  },
  {
    icon: "M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 3 9 3 12 0v-5",
    v: "8+",
    l: "Years of\nTeaching",
  },
  // TODO: real content
  {
    icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.4 2.4 3.6 5.4 3.6 9s-1.2 6.6-3.6 9c-2.4-2.4-3.6-5.4-3.6-9S9.6 5.4 12 3z",
    v: "3",
    l: "Countries\nTaught In",
  },
];

export default function Hero() {
  const root = useRef(null);
  const [bgOk, setBgOk] = useState(true);
  const [pOk, setPOk] = useState(true);

  useEffect(() => {
    const bg = new Image();
    bg.onerror = () => setBgOk(false);
    bg.src = BG_SRC;
    const p = new Image();
    p.onerror = () => setPOk(false);
    p.src = PORTRAIT_SRC;
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty(
          "--p",
          Math.min(window.scrollY / 800, 1).toFixed(4),
        );
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="nh" ref={root}>
      <style>{CSS}</style>

      <div className="nh-stack" aria-hidden="true">
        <div className={"nh-bg" + (bgOk ? "" : " none")} />
        <span className="nh-spark s1" />
        <span className="nh-spark s2" />
        <span className="nh-spark s3" />
        <span className="nh-spark s4" />
        <div className="nh-scrim" />
        <div className="nh-veil" />
      </div>

      <div className="nh-in">
        <div className="nh-copy">
          <span className="nh-eyebrow rv e1">
            <i className="dot" />
            Learn. Trade. Grow.
          </span>

          <h1>
            <span className="rv e2">Master the Markets</span>
            <span className="rv e3">
              with <em>Knowledge.</em>
            </span>
            <span className="rv e4">
              Strategy <em>&amp;</em> Discipline
            </span>
          </h1>

          <p className="rv e5">
            Nishkam Trading Academy — empowering traders with the right
            education, proven strategies and advanced tools to navigate the
            financial markets with confidence.
          </p>

          <div className="nh-acts rv e6">
            <Link to="/free-learning" className="nh-btn line">
              Start Learning
            </Link>
            <a
              href={REGISTER_URL}
              className="nh-btn fill"
              target="_blank"
              rel="noopener noreferrer"
            >
              Register Now
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              >
                <path d="M5 12h13M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {pOk && (
          <div className="nh-person-wrap" aria-hidden="true">
            <span className="nh-glow" />
            <img className="nh-person" src={PORTRAIT_SRC} alt="" />
          </div>
        )}
      </div>

      <div className="nh-stats">
        <div className="nh-stats-in">
          {STATS.map((s, i) => (
            <div
              className="nh-stat"
              key={s.v}
              style={{ animationDelay: `${900 + i * 75}ms` }}
            >
              <span className="nh-si">
                <svg
                  viewBox="0 0 24 24"
                  width="30"
                  height="30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={s.icon} />
                </svg>
              </span>
              <div>
                <span className="nh-sv">{s.v}</span>
                <span className="nh-sl">{s.l}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const CSS = `
.nh{
  --gold:#E8A93C;
  --gold-dim:#C98F26;
  --void:#07070A;--paper:#F5F3ED;
  --ink:#14141A;--ink-2:#4A4740;
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;

  /* ═══ TUNING ═══
     --bg-zoom     image height vs the hero. Above 100% gives --bg-y room.
     --bg-x        horizontal crop  (0% left … 100% right)
     --bg-y        vertical crop — LOWER number = image sits HIGHER
     --bg-shift    extra px slide to the right
     --scrim-max   darkness over the text side
     --person-x    founder's centre, % from the left   (desktop)
     --person-h    founder's height as a share of the hero (desktop)
     --person-w    horizontal squeeze; 1 = natural, .90 = slimmer
     --person-lum  founder's brightness
     --bar-h       px above the hero base (lower = further down)     */
  --bg-blur:1.2px;
  --bg-zoom:100%;
  --bg-x:52%;
  --bg-y:0%;
  --bg-dim:1.1;
  --bg-shift:210px;
  --scrim-max:.82;
  --person-x:53%;
  --person-h:88%;
  --person-w:.93;
  --person-lum:.72;
  --bar-h:20px;

  --p:0;
  position:relative;overflow:hidden;isolation:isolate;
  background:var(--void);color:var(--paper);font-family:var(--fh);
  min-height:100svh;display:flex;flex-direction:column;
}
.nh *{font-family:inherit;}

.nh-stack{position:absolute;inset:0;z-index:0;pointer-events:none;
  overflow:hidden;isolation:isolate;background:var(--void);}

/* ── background ── */
.nh-bg{position:absolute;top:-20px;bottom:-20px;
  left:calc(-20px + var(--bg-shift));right:calc(-20px - var(--bg-shift));
  background-image:url('/hero-bg.webp');
  background-size:auto var(--bg-zoom);
  background-position:var(--bg-x) var(--bg-y);
  background-repeat:no-repeat;
  background-color:var(--void);
  filter:blur(var(--bg-blur)) saturate(1.24) contrast(1.08) brightness(var(--bg-dim));
  transform:scale(1.03) translateY(calc(var(--p) * 20px));
  animation:bgIn 1.6s cubic-bezier(.22,.7,.3,1) both;}
@keyframes bgIn{from{opacity:0;transform:scale(1.08)}to{opacity:1}}
.nh-bg.none{background-image:none;filter:none;left:0;right:0;
  background:radial-gradient(900px 600px at 72% 44%,rgba(232,169,60,.2),transparent 66%),var(--void);}

.nh-spark{position:absolute;border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,rgba(232,169,60,.8),rgba(232,169,60,0) 70%);}
.s1{width:6px;height:6px;left:72%;top:56%;animation:float1 11s ease-in-out infinite;}
.s2{width:4px;height:4px;left:84%;top:34%;animation:float2 14s ease-in-out infinite;}
.s3{width:8px;height:8px;left:91%;top:64%;animation:float1 17s ease-in-out 2s infinite;}
.s4{width:5px;height:5px;left:78%;top:18%;animation:float2 13s ease-in-out 1s infinite;}
@keyframes float1{0%,100%{transform:translate(0,0);opacity:.25}
  50%{transform:translate(14px,-34px);opacity:.8}}
@keyframes float2{0%,100%{transform:translate(0,0);opacity:.2}
  50%{transform:translate(-18px,-26px);opacity:.65}}

.nh-scrim{position:absolute;inset:0;
  background:linear-gradient(100deg,
      rgba(7,7,10,var(--scrim-max)) 0%,
      rgba(7,7,10,calc(var(--scrim-max) - .08)) 22%,
      rgba(7,7,10,.5) 38%,
      rgba(7,7,10,.14) 54%,
      rgba(7,7,10,0) 68%);}
.nh-veil{position:absolute;inset:0;
  background:linear-gradient(180deg,rgba(7,7,10,.44),transparent 20%,transparent 64%,rgba(7,7,10,.86));}

/* ── founder (desktop: absolute) ── */
.nh-person-wrap{position:absolute;left:var(--person-x);
  bottom:var(--bar-h);height:var(--person-h);z-index:1;
  transform:translateX(-50%) translateY(calc(var(--p) * -18px)) scaleX(var(--person-w));
  transform-origin:bottom center;
  display:flex;align-items:flex-end;justify-content:center;pointer-events:none;}
.nh-glow{position:absolute;bottom:4%;left:50%;transform:translateX(-50%);
  width:84%;height:56%;border-radius:50%;
  background:radial-gradient(circle,rgba(232,169,60,.16),transparent 68%);
  filter:blur(58px);animation:breathe 7s ease-in-out infinite;}
@keyframes breathe{0%,100%{opacity:.6;transform:translateX(-50%) scale(1)}
                   50%{opacity:.9;transform:translateX(-50%) scale(1.12)}}

.nh-person{position:relative;height:100%;width:auto;max-width:none;
  object-fit:contain;object-position:bottom;
  filter:brightness(var(--person-lum)) contrast(1.02) saturate(.94)
         drop-shadow(0 26px 54px rgba(0,0,0,.94));
  animation:pIn 1.3s cubic-bezier(.22,.7,.3,1) .35s both,
            sway 9s ease-in-out 1.7s infinite;}
@keyframes pIn{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:none}}
@keyframes sway{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}

/* ── copy ── */
.nh-in{position:relative;z-index:2;flex:1;width:100%;
  max-width:1400px;margin:0 auto;
  padding:clamp(30px,3.6vw,54px) clamp(28px,4vw,64px);
  display:flex;align-items:center;}
.nh-copy{max-width:min(560px,44%);}

.rv{display:block;opacity:0;animation:up .85s cubic-bezier(.22,.7,.3,1) both;}
.e1{animation-delay:.08s}.e2{animation-delay:.2s}.e3{animation-delay:.31s}
.e4{animation-delay:.42s}.e5{animation-delay:.58s}.e6{animation-delay:.72s}
@keyframes up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}

.nh-eyebrow{display:inline-flex !important;align-items:center;gap:9px;
  margin-bottom:clamp(14px,1.8vw,22px);
  font-size:11.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;
  color:var(--gold);}
.nh-eyebrow .dot{width:6px;height:6px;border-radius:50%;background:var(--gold);flex-shrink:0;}

.nh h1{margin:0;font-size:clamp(1.85rem,4vw,3.3rem);font-weight:800;
  line-height:1.12;letter-spacing:-.025em;color:#FFF;
  text-shadow:0 2px 26px rgba(0,0,0,.95);}
.nh h1 em{font-style:normal;font-weight:800;
  color:var(--gold);-webkit-text-fill-color:var(--gold);}

.nh-copy>p{margin:clamp(16px,2.2vw,26px) 0 0;max-width:430px;
  font-size:clamp(13.5px,1.05vw,15px);font-weight:400;line-height:1.7;
  color:#C4C0B8;text-shadow:0 1px 16px rgba(0,0,0,.95);}

.nh-acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:clamp(20px,2.8vw,34px);}
.nh-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;
  padding:clamp(12px,1.2vw,14px) clamp(22px,2.2vw,28px);border-radius:6px;
  font-size:12px;font-weight:700;letter-spacing:.02em;
  text-decoration:none;white-space:nowrap;border:1.5px solid transparent;
  transition:transform .28s,box-shadow .28s,color .28s,border-color .28s,background .28s;}
.nh-btn svg{transition:transform .28s;}
.nh-btn:hover svg{transform:translateX(3px);}
.nh-btn.fill{background:var(--gold);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.7);}
.nh-btn.fill:hover{background:#F2B84E;transform:translateY(-2px);
  box-shadow:0 16px 34px -12px rgba(232,169,60,.85);}
.nh-btn.line{background:rgba(7,7,10,.35);color:#FFF;
  border-color:rgba(232,169,60,.7);backdrop-filter:blur(8px);}
.nh-btn.line:hover{border-color:var(--gold);color:var(--gold);
  background:rgba(232,169,60,.12);transform:translateY(-2px);}

/* ══ WHITE STAT BAR — 6 across, compact ══ */
.nh-stats{position:relative;z-index:4;flex-shrink:0;background:#FFF;
  box-shadow:0 -20px 50px -20px rgba(0,0,0,.6);}
.nh-stats-in{max-width:1400px;margin:0 auto;padding:0 clamp(18px,3vw,44px);
  display:grid;grid-template-columns:repeat(6,1fr);}
.nh-stat{display:flex;align-items:center;gap:11px;
  padding:clamp(14px,1.5vw,19px) clamp(8px,1vw,15px);
  border-right:1px solid rgba(20,20,26,.1);opacity:0;
  animation:up .8s cubic-bezier(.22,.7,.3,1) both;transition:background .3s;}
.nh-stat:last-child{border-right:none;}
.nh-stat:hover{background:rgba(232,169,60,.06);}
.nh-si{flex-shrink:0;color:var(--gold-dim);transition:transform .3s,color .3s;}
.nh-stat:hover .nh-si{transform:scale(1.08) rotate(-5deg);color:var(--gold);}
.nh-sv{display:block;font-size:clamp(16px,1.55vw,21px);font-weight:800;
  color:var(--ink);line-height:1.05;letter-spacing:-.02em;
  font-variant-numeric:tabular-nums;}
.nh-sl{display:block;margin-top:2px;font-size:clamp(9.5px,.72vw,11px);
  font-weight:500;line-height:1.3;color:var(--ink-2);white-space:pre-line;}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:1300px){
  .nh{--person-x:53%;--person-h:84%;--bg-shift:150px;}
  .nh-copy{max-width:min(470px,47%);}
  .nh-si svg{width:26px;height:26px;}
  .nh-stat{gap:9px;}
}

/* ── tablet & mobile ── */
@media (max-width:1080px){
  .nh{
    --bg-zoom:135%;--bg-x:62%;--bg-y:4%;--bg-dim:.94;--bg-shift:0px;
    --scrim-max:.78;--person-w:.92;
    min-height:auto;
  }
  .nh-in{align-items:flex-end;gap:clamp(4px,1.2vw,14px);
    padding:clamp(26px,4.6vw,40px) clamp(14px,3vw,26px) 0;}
  .nh-copy{flex:1 1 42%;max-width:none;min-width:0;
    padding-bottom:clamp(18px,3.4vw,30px);}
  .nh-copy>p{max-width:none;}

  .nh-person-wrap{position:relative;left:auto;bottom:auto;
    flex:0 0 58%;height:auto;align-self:flex-end;max-width:58%;
    margin-right:calc(-1 * clamp(14px,3vw,26px));
    transform:scaleX(var(--person-w));transform-origin:bottom center;}
  .nh-person{height:auto;width:100%;
    max-height:min(78vh,680px);max-width:100%;object-fit:contain;
    animation:pIn 1.1s cubic-bezier(.22,.7,.3,1) .3s both;}
  .nh-glow{bottom:0;width:86%;height:52%;filter:blur(42px);}

  .nh-scrim{background:linear-gradient(104deg,
      rgba(7,7,10,.92) 0%,rgba(7,7,10,.76) 30%,
      rgba(7,7,10,.34) 56%,rgba(7,7,10,.1) 100%);}
  .nh-veil{background:linear-gradient(180deg,rgba(7,7,10,.42),transparent 24%,rgba(7,7,10,.82));}
  .nh-spark{display:none;}

  .nh-stats-in{grid-template-columns:repeat(3,1fr);}
  .nh-stat:nth-child(3n){border-right:none;}
  .nh-stat:nth-child(-n+3){border-bottom:1px solid rgba(20,20,26,.1);}
}

@media (max-width:760px){
  .nh{--bg-x:66%;}
  .nh-in{gap:0;padding:20px 12px 0;}
  .nh h1{font-size:clamp(1.25rem,4.3vw,1.7rem);line-height:1.2;}
  .nh-eyebrow{font-size:9px;letter-spacing:.1em;gap:6px;margin-bottom:9px;}
  .nh-eyebrow .dot{width:5px;height:5px;}
  .nh-copy>p{font-size:12px;line-height:1.58;}
  .nh-acts{gap:7px;margin-top:14px;flex-direction:column;align-items:stretch;}
  .nh-btn{width:100%;padding:10px 14px;font-size:10.5px;}
  .nh-copy{flex:1 1 38%;padding-bottom:16px;}
  .nh-person-wrap{flex:0 0 62%;max-width:62%;
    margin-right:calc(-1 * clamp(12px,3vw,20px));}
  .nh-person{max-height:min(74vh,600px);}

  /* clean 2×3 grid */
  .nh-stats-in{grid-template-columns:repeat(2,1fr);
    padding:clamp(6px,2vw,12px) clamp(12px,4vw,20px);}
  .nh-stat{border-right:1px solid rgba(20,20,26,.09);
    border-bottom:1px solid rgba(20,20,26,.09);
    padding:15px 10px;gap:11px;}
  .nh-stat:nth-child(2n){border-right:none;}
  .nh-stat:nth-last-child(-n+2){border-bottom:none;}
  .nh-si svg{width:26px;height:26px;}
  .nh-sv{font-size:19px;}
  .nh-sl{font-size:10.5px;margin-top:3px;}
}

@media (max-width:520px){
  .nh{--bg-x:70%;--person-w:.91;}
  .nh-in{padding:16px 8px 0;}
  .nh h1{font-size:clamp(1.05rem,5vw,1.4rem);letter-spacing:-.02em;}
  .nh-copy>p{font-size:11px;line-height:1.55;margin-top:10px;}
  .nh-acts{margin-top:12px;}
  .nh-btn{padding:9px 11px;font-size:10px;}
  .nh-copy{flex:1 1 36%;padding-bottom:14px;}
  .nh-person-wrap{flex:0 0 66%;max-width:66%;margin-right:-10px;}
  .nh-person{max-height:min(70vh,540px);}
  .nh-stat{padding:13px 8px;gap:9px;}
  .nh-si svg{width:23px;height:23px;}
  .nh-sv{font-size:17px;}
  .nh-sl{font-size:9.5px;}
}

@media (max-width:380px){
  .nh h1{font-size:.98rem;}
  .nh-copy>p{display:none;}
  .nh-copy{flex:1 1 34%;}
  .nh-person-wrap{flex:0 0 68%;max-width:68%;}
  .nh-person{max-height:min(66vh,470px);}
  .nh-stats-in{grid-template-columns:1fr;}
  .nh-stat{border-right:none;padding:12px 6px;}
  .nh-stat:last-child{border-bottom:none;}
}

@media (max-height:760px) and (min-width:1081px){
  .nh h1{font-size:clamp(1.75rem,3.3vw,2.6rem);}
  .nh-copy>p{display:none;}
  .nh{--person-h:80%;}
}

@media (prefers-reduced-motion:reduce){
  .rv,.nh-person,.nh-stat,.nh-bg{opacity:1;animation:none;}
  .nh-glow,.nh-spark{animation:none;}
  .nh-bg{transform:scale(1.03);}
}
`;
