import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../lib/api";
import { CSS as LIST_CSS, excerpt, fmtDate, readTime } from "./News";

const I = {
  arrow: "M5 12h13M12 5l7 7-7 7",
  back: "M19 12H6M11 5l-7 7 7 7",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9",
  cal: "M7 3v3M17 3v3M3.5 9h17M5 5h14a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 19 21H5a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 5 5z",
  alert:
    "M12 9.2v4.4M12 17.2h.01M10.3 3.9L2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  link: "M9.5 14.5l5-5M10.5 6.5l1.7-1.7a4 4 0 0 1 5.6 5.6l-1.7 1.7M13.5 17.5l-1.7 1.7a4 4 0 0 1-5.6-5.6l1.7-1.7",
  check: "M20 6L9 17l-5-5",
  wa: "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.58-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z",
  x: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z",
  li: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13M7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0",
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

export default function NewsPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [more, setMore] = useState([]);
  const [state, setState] = useState("loading");
  const [copied, setCopied] = useState(false);
  const [prog, setProg] = useState(0);

  useEffect(() => {
    let alive = true;
    setState("loading");
    window.scrollTo(0, 0);

    api
      .get(`/api/news/${slug}`)
      .then((p) => {
        if (!alive) return;
        setPost(p);
        setState("ok");
      })
      .catch(() => alive && setState("missing"));

    api
      .get("/api/news")
      .then((rows) => alive && setMore(Array.isArray(rows) ? rows : []))
      .catch(() => {});

    return () => {
      alive = false;
    };
  }, [slug]);

  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProg(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [state]);

  const url = typeof window !== "undefined" ? window.location.href : "";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  const paras = (post?.body || "")
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  const related = more.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="nw np">
      <style>{LIST_CSS}</style>
      <style>{CSS}</style>

      {state === "ok" && (
        <span
          className="np-prog"
          style={{ transform: `scaleX(${prog})` }}
          aria-hidden="true"
        />
      )}

      {state === "loading" && (
        <div className="np-load">
          <span className="np-spin" aria-hidden="true" />
          <p>Loading article…</p>
        </div>
      )}

      {state === "missing" && (
        <section className="np-gone">
          <div className="nw-wrap">
            <span className="nw-msg-i err">
              <Ico d={I.alert} size={22} />
            </span>
            <h1>Article not found</h1>
            <p>This post may have been unpublished, or the link is wrong.</p>
            <Link to="/news" className="nw-btn gold">
              Back to all news <Ico d={I.arrow} size={15} />
            </Link>
          </div>
        </section>
      )}

      {state === "ok" && post && (
        <>
          <article>
            {/* ═══ HEADER ═══ */}
            <header className="np-head">
              <span className="np-glow" aria-hidden="true" />
              <div className="nw-wrap">
                <nav className="np-crumb">
                  <Link to="/">Home</Link>
                  <b aria-hidden="true">/</b>
                  <Link to="/news">News</Link>
                  <b aria-hidden="true">/</b>
                  <span>{post.category || "Article"}</span>
                </nav>

                {post.category && (
                  <span className="nw-tagx np-cat">{post.category}</span>
                )}

                <h1>{post.title}</h1>

                <div className="np-bar">
                  <div className="np-by">
                    <span className="np-av" aria-hidden="true">
                      N
                    </span>
                    <span className="np-by-t">
                      {/* TODO: real author field */}
                      <b>Nishkam Research Team</b>
                      <span className="np-facts">
                        <i>
                          <Ico d={I.cal} size={12} />
                          {fmtDate(post.created_at)}
                        </i>
                        <em aria-hidden="true" />
                        <i>
                          <Ico d={I.clock} size={12} />
                          {readTime(post.body)} min read
                        </i>
                      </span>
                    </span>
                  </div>

                  <div className="np-share-row">
                    <span className="np-share-l">Share</span>
                    <a
                      className="np-sh wa"
                      href={`https://wa.me/?text=${encodeURIComponent(post.title + " " + url)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Share on WhatsApp"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="15"
                        height="15"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d={I.wa} />
                      </svg>
                    </a>
                    <a
                      className="np-sh x"
                      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Share on X"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d={I.x} />
                      </svg>
                    </a>
                    <a
                      className="np-sh li"
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Share on LinkedIn"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="15"
                        height="15"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d={I.li} />
                      </svg>
                    </a>
                    <button
                      type="button"
                      className={"np-sh cp" + (copied ? " on" : "")}
                      onClick={copy}
                      aria-label="Copy link"
                    >
                      <Ico d={copied ? I.check : I.link} size={15} sw={2} />
                    </button>
                  </div>
                </div>
              </div>
            </header>

            {/* ═══ HERO IMAGE ═══ */}
            {post.image_path && (
              <div className="nw-wrap">
                <figure className="np-hero-img">
                  <img src={post.image_path} alt={post.title} />
                </figure>
              </div>
            )}

            {/* ═══ BODY ═══ */}
            <div className="nw-wrap">
              <div className="np-body">
                {paras.length > 0 ? (
                  paras.map((p, i) => <p key={i}>{p}</p>)
                ) : (
                  <p className="np-empty">This post has no content yet.</p>
                )}
              </div>

              <div className="np-foot">
                <div className="np-foot-l">
                  <span>Found this useful?</span>
                  <b>Share it with someone who trades.</b>
                </div>
                <div className="np-share-row">
                  <a
                    className="np-sh wa"
                    href={`https://wa.me/?text=${encodeURIComponent(post.title + " " + url)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on WhatsApp"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="15"
                      height="15"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d={I.wa} />
                    </svg>
                  </a>
                  <a
                    className="np-sh x"
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on X"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d={I.x} />
                    </svg>
                  </a>
                  <a
                    className="np-sh li"
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on LinkedIn"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="15"
                      height="15"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d={I.li} />
                    </svg>
                  </a>
                  <button
                    type="button"
                    className={"np-sh cp" + (copied ? " on" : "")}
                    onClick={copy}
                    aria-label="Copy link"
                  >
                    <Ico d={copied ? I.check : I.link} size={15} sw={2} />
                  </button>
                </div>
              </div>

              <aside className="np-cta">
                <div className="np-cta-t">
                  <b>Want the full framework?</b>
                  <small>
                    The free session covers the whole system end to end. No
                    card, no commitment.
                  </small>
                </div>
                <Link to="/free-trading" className="nw-btn gold">
                  Book a free seat <Ico d={I.arrow} size={15} />
                </Link>
              </aside>

              <Link to="/news" className="np-back">
                <Ico d={I.back} size={15} />
                Back to all articles
              </Link>
            </div>
          </article>

          {/* ═══ RELATED ═══ */}
          {related.length > 0 && (
            <section className="np-rel">
              <div className="nw-wrap">
                <div className="np-sep">
                  <span>Keep reading</span>
                  <i aria-hidden="true" />
                  <Link to="/news">
                    View all <Ico d={I.arrow} size={13} />
                  </Link>
                </div>

                <div className="nw-grid np-rel-grid">
                  {related.map((p) => (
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
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

const CSS = `
/* ── reading progress ── */
.np-prog{position:fixed;top:0;left:0;right:0;height:3px;z-index:900;
  transform-origin:left;transform:scaleX(0);
  background:linear-gradient(90deg,var(--gold-dim),var(--gold-lit));
  box-shadow:0 0 12px rgba(232,169,60,.7);}

.np-load{display:flex;flex-direction:column;align-items:center;justify-content:center;
  gap:16px;min-height:60vh;}
.np-load p{margin:0;font-size:13px;color:var(--dim);}
.np-spin{width:34px;height:34px;border-radius:50%;
  border:2px solid rgba(232,169,60,.18);border-top-color:var(--gold);
  animation:npSpin .8s linear infinite;}
@keyframes npSpin{to{transform:rotate(360deg)}}

.np-gone{padding:clamp(70px,10vw,140px) 0;text-align:center;}
.np-gone h1{margin:0 0 12px;font-size:clamp(1.4rem,3vw,2rem);font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.np-gone p{margin:0 auto 26px;max-width:42ch;font-size:14px;line-height:1.75;color:var(--mute);}

/* ══ HEADER ══ */
.np-head{position:relative;overflow:hidden;
  padding:clamp(26px,3.4vw,42px) 0 clamp(28px,3.4vw,44px);
  background:
    radial-gradient(760px 420px at 24% -20%,rgba(232,169,60,.13),transparent 64%),
    linear-gradient(170deg,#12121A,#08080B 72%);
  border-bottom:1px solid var(--ld);}
.np-glow{position:absolute;top:-34%;right:-6%;width:460px;height:460px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.13),transparent 66%);filter:blur(70px);}

.np-crumb{display:flex;align-items:center;gap:9px;flex-wrap:wrap;
  margin-bottom:clamp(18px,2.2vw,26px);
  font-size:11.5px;font-weight:500;color:var(--dim);}
.np-crumb a{color:var(--dim);transition:color .25s;}
.np-crumb a:hover{color:var(--gold);}
.np-crumb b{font-weight:400;opacity:.35;}
.np-crumb span{color:var(--gold-lit);font-weight:600;}

.np-cat{display:inline-block;margin-bottom:16px;}

.np-head h1{margin:0 0 clamp(22px,2.8vw,32px);max-width:20ch;
  font-size:clamp(1.75rem,4.2vw,3rem);font-weight:800;
  line-height:1.1;letter-spacing:-.035em;color:#FFF;text-wrap:balance;}

/* ── author + share bar ── */
.np-bar{display:flex;align-items:center;justify-content:space-between;
  gap:20px;flex-wrap:wrap;
  padding-top:clamp(18px,2.2vw,24px);border-top:1px solid var(--ld);}

.np-by{display:flex;align-items:center;gap:13px;min-width:0;}
.np-av{display:grid;place-items:center;width:42px;height:42px;flex-shrink:0;
  border-radius:50%;font-size:16px;font-weight:800;color:#1A1203;
  background:linear-gradient(140deg,#FFD98A,#E8A93C 55%,#B8801F);
  box-shadow:0 6px 18px -7px rgba(232,169,60,.8);}
.np-by-t{display:flex;flex-direction:column;gap:5px;min-width:0;}
.np-by-t>b{font-size:13.5px;font-weight:700;letter-spacing:-.01em;color:#FFF;}

.np-facts{display:flex;align-items:center;gap:10px;flex-wrap:wrap;
  font-size:11.5px;font-weight:500;color:var(--dim);}
.np-facts i{display:inline-flex;align-items:center;gap:6px;font-style:normal;}
.np-facts i svg{color:var(--gold-dim);flex-shrink:0;}
.np-facts em{width:3px;height:3px;border-radius:50%;
  background:currentColor;opacity:.4;flex-shrink:0;}

.np-share-row{display:flex;align-items:center;gap:8px;flex-shrink:0;}
.np-share-l{margin-right:2px;font-size:10px;font-weight:700;
  letter-spacing:.18em;text-transform:uppercase;color:var(--dim);}
.np-sh{display:grid;place-items:center;width:38px;height:38px;
  border-radius:11px;cursor:pointer;flex-shrink:0;
  background:rgba(255,255,255,.04);border:1px solid var(--ld);
  color:rgba(238,235,228,.65);
  transition:transform .28s var(--ez),background .28s,border-color .28s,color .28s;}
.np-sh:hover{transform:translateY(-3px);}
.np-sh.wa:hover{color:#25D366;border-color:rgba(37,211,102,.5);background:rgba(37,211,102,.1);}
.np-sh.x:hover{color:#FFF;border-color:rgba(255,255,255,.4);background:rgba(255,255,255,.1);}
.np-sh.li:hover{color:#2F80F2;border-color:rgba(47,128,242,.5);background:rgba(47,128,242,.1);}
.np-sh.cp:hover{color:var(--gold);border-color:var(--lg);background:rgba(232,169,60,.1);}
.np-sh.cp.on{color:#4CC98A;border-color:rgba(76,201,138,.5);background:rgba(76,201,138,.11);}

/* ══ HERO IMAGE ══ */
.np-hero-img{position:relative;z-index:3;margin:clamp(-26px,-2.6vw,-40px) 0 0;
  border-radius:18px;overflow:hidden;
  border:1px solid var(--lg);background:#0F0E13;
  box-shadow:0 40px 90px -46px rgba(0,0,0,.95);}
.np-hero-img img{display:block;width:100%;
  height:clamp(220px,38vw,460px);object-fit:cover;}

/* ══ BODY ══ */
.np-body{max-width:70ch;margin:clamp(34px,4.4vw,58px) auto 0;}
.np-body p{margin:0 0 clamp(18px,2vw,26px);
  font-size:clamp(14.5px,1.1vw,16px);line-height:1.95;color:#BDB8B0;}
.np-body p:first-child{font-size:clamp(15.5px,1.25vw,17.5px);line-height:1.85;
  color:#DCD7CE;padding-left:16px;border-left:2px solid var(--gold);}
.np-empty{color:var(--dim) !important;font-style:italic;
  border-left:none !important;padding-left:0 !important;}

/* ── share footer ── */
.np-foot{display:flex;align-items:center;justify-content:space-between;
  gap:18px;flex-wrap:wrap;max-width:70ch;
  margin:clamp(30px,3.6vw,46px) auto 0;padding:clamp(18px,2.2vw,24px);
  border-radius:14px;
  background:rgba(255,255,255,.028);border:1px solid var(--ld);}
.np-foot-l{display:flex;flex-direction:column;gap:4px;min-width:0;}
.np-foot-l span{font-size:10.5px;font-weight:700;letter-spacing:.16em;
  text-transform:uppercase;color:var(--gold-dim);}
.np-foot-l b{font-size:14px;font-weight:700;letter-spacing:-.015em;color:#FFF;}

/* ── inline CTA ── */
.np-cta{display:flex;align-items:center;justify-content:space-between;
  gap:clamp(16px,2vw,26px);flex-wrap:wrap;max-width:70ch;
  margin:clamp(18px,2.2vw,26px) auto 0;padding:clamp(20px,2.4vw,28px);
  border-radius:16px;
  background:linear-gradient(120deg,rgba(36,29,15,.72),rgba(13,12,16,.9));
  border:1px solid var(--lg);}
.np-cta-t{display:flex;flex-direction:column;gap:6px;min-width:0;flex:1;}
.np-cta-t b{font-size:15px;font-weight:700;letter-spacing:-.02em;color:#FFF;}
.np-cta-t small{font-size:12px;line-height:1.68;color:var(--mute);}

.np-back{display:inline-flex;align-items:center;gap:10px;
  margin:clamp(26px,3vw,38px) auto 0;
  max-width:70ch;padding:12px 22px 12px 18px;border-radius:100px;
  background:rgba(255,255,255,.04);border:1px solid var(--ld);
  font-size:12px;font-weight:700;letter-spacing:.04em;color:var(--paper);
  transition:border-color .28s,color .28s,background .28s;}
.np-back svg{transition:transform .28s;}
.np-back:hover{border-color:var(--lg);color:var(--gold);background:rgba(232,169,60,.08);}
.np-back:hover svg{transform:translateX(-3px);}

/* ══ RELATED ══ */
.np-rel{margin-top:clamp(44px,5vw,72px);
  padding:clamp(40px,5vw,68px) 0 clamp(56px,6.5vw,92px);
  background:linear-gradient(180deg,#0B0A0E,#08080B);
  border-top:1px solid var(--ld);}
.np-sep{display:flex;align-items:center;gap:18px;margin-bottom:clamp(18px,2.2vw,26px);}
.np-sep span{flex-shrink:0;font-size:10px;font-weight:700;
  letter-spacing:.24em;text-transform:uppercase;color:var(--gold-lit);}
.np-sep i{flex:1;height:1px;background:linear-gradient(90deg,var(--lg),transparent);}
.np-sep a{flex-shrink:0;display:inline-flex;align-items:center;gap:7px;
  font-size:11.5px;font-weight:700;color:var(--gold);}
.np-sep a svg{transition:transform .3s;}
.np-sep a:hover svg{transform:translateX(3px);}
.np-rel-grid{grid-template-columns:repeat(3,1fr);margin-top:0;}
.np-rel-grid .nw-card-media{height:clamp(140px,13vw,168px);}
.np-rel-grid .nw-card-txt h3{font-size:15px;}
.np-rel-grid .nw-card-txt>p{font-size:12.5px;}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:900px){
  .np-rel-grid{grid-template-columns:repeat(2,1fr);}
  .np-rel-grid .nw-card:nth-child(3){display:none;}
}
@media (max-width:640px){
  .np-hero-img{margin-top:0;border-radius:14px;}
  .np-bar{flex-direction:column;align-items:flex-start;gap:16px;}
  .np-share-row{width:100%;}
  .np-share-l{display:none;}
  .np-foot{flex-direction:column;align-items:flex-start;}
  .np-cta{flex-direction:column;align-items:flex-start;}
  .np-cta .nw-btn{width:100%;}
  .np-back{width:100%;justify-content:center;}
  .np-rel-grid{grid-template-columns:1fr;}
  .np-rel-grid .nw-card:nth-child(3){display:flex;}
  .np-sep a{display:none;}
}
@media (prefers-reduced-motion:reduce){
  .np-prog{transition:none;}
}
`;
