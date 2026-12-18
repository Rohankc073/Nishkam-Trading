import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

/* digits only, country code first */
const WHATSAPP = "919660082686";
const WA_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent("Hi, I'd like to know more about the current offers.")}`;

const I = {
  arrow: "M5 12h13M12 5l7 7-7 7",
  down: "M12 4v13M6 12l6 6 6-6",
  gift: "M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z",
  spark: "M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9",
  cal: "M7 3v3M17 3v3M3.5 9h17M5 5h14a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 19 21H5a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 5 5z",
  check: "M20 6L9 17l-5-5",
  chev: "M6 9l6 6 6-6",
  close: "M18 6L6 18M6 6l12 12",
  alert:
    "M12 9.2v4.4M12 17.2h.01M10.3 3.9L2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  fire: "M12 22c4 0 6.5-2.6 6.5-6 0-4.4-4-5.6-3.2-10C12.6 7.4 12 9.6 12 11c-1-.9-1.4-2.2-1.4-3.6C8 9.6 5.5 12 5.5 16c0 3.4 2.5 6 6.5 6z",
  wa: "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.58-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.510-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.450-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z",
  form: "M8 3h8l4 4v14H4V3h4zM15 3v5h5M8 13h8M8 17h5",
  trophy:
    "M8 21h8M12 17.5V21M6.5 3h11v5.5a5.5 5.5 0 0 1-11 0zM6.5 5H4a2.5 2.5 0 0 0 2.5 4.5M17.5 5H20a2.5 2.5 0 0 1-2.5 4.5",
  crown: "M3 18h18M4 18L2.5 7l5 4L12 4l4.5 7 5-4L20 18",
  ticket:
    "M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.5a2.5 2.5 0 0 0 0 5V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.5a2.5 2.5 0 0 0 0-5zM14.5 5v14",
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

const fmtDate = (d) => {
  if (!d) return "";
  const dt = new Date(d);
  if (isNaN(dt)) return "";
  return dt.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

/* days remaining, or null if open-ended */
const daysLeft = (ends) => {
  if (!ends) return null;
  const dt = new Date(ends);
  if (isNaN(dt)) return null;
  dt.setHours(23, 59, 59, 999);
  return Math.ceil((dt - Date.now()) / 86400000);
};

/* started within the last week */
const isNew = (starts) => {
  if (!starts) return false;
  const dt = new Date(starts);
  if (isNaN(dt)) return false;
  const age = (Date.now() - dt) / 86400000;
  return age >= 0 && age <= 7;
};

/* ── generated artwork, used wherever an offer has no image ── */
const ART = [
  { icon: I.gift, cls: "a1" },
  { icon: I.trophy, cls: "a2" },
  { icon: I.crown, cls: "a3" },
];

function Art({ i = 0, big = false, label = "NTA Reward" }) {
  const a = ART[i % ART.length];
  return (
    <span
      className={"of-art " + a.cls + (big ? " big" : "")}
      aria-hidden="true"
    >
      <span className="of-art-pat" />
      <span className="of-art-med">
        <Ico d={a.icon} size={big ? 46 : 30} sw={1.4} />
      </span>
      <span className="of-art-lbl">{label}</span>
    </span>
  );
}

/* image if the offer has one, generated art otherwise */
function Media({ p, i, big, bad, onBad }) {
  if (p.image_path && !bad) {
    return (
      <img
        className="of-media-img"
        src={p.image_path}
        alt=""
        loading={big ? "eager" : "lazy"}
        onError={onBad}
      />
    );
  }
  return <Art i={i} big={big} />;
}

/* live countdown for the featured offer */
function Countdown({ ends }) {
  const [t, setT] = useState(null);

  useEffect(() => {
    if (!ends) return;
    const dt = new Date(ends);
    if (isNaN(dt)) return;
    dt.setHours(23, 59, 59, 999);

    const tick = () => {
      const ms = dt - Date.now();
      if (ms <= 0) return setT(null);
      setT({
        d: Math.floor(ms / 86400000),
        h: Math.floor((ms / 3600000) % 24),
        m: Math.floor((ms / 60000) % 60),
        s: Math.floor((ms / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [ends]);

  if (!t) return null;

  return (
    <div className="of-cd">
      <span className="of-cd-l">
        <Ico d={I.clock} size={13} sw={2} />
        Ends in
      </span>
      <div className="of-cd-u">
        {[
          ["Days", t.d],
          ["Hrs", t.h],
          ["Min", t.m],
          ["Sec", t.s],
        ].map(([k, v]) => (
          <span className="of-cd-b" key={k}>
            <b>{String(v).padStart(2, "0")}</b>
            <i>{k}</i>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── hero: a stack of floating reward vouchers ── */
const VOUCHERS = [
  {
    cls: "v1",
    kicker: "Student reward",
    title: "Milestone Bonus",
    note: "Unlocked on completion",
    icon: I.gift,
  },
  {
    cls: "v2",
    kicker: "Partner perk",
    title: "Growth Reward",
    note: "For active partners",
    icon: I.trophy,
  },
  {
    cls: "v3",
    kicker: "Seasonal",
    title: "Limited Offer",
    note: "While it runs",
    icon: I.crown,
  },
];

function HeroVisual() {
  return (
    <div className="of-vis" aria-hidden="true">
      <span className="of-vis-glow" />
      <span className="of-vis-ring" />
      {VOUCHERS.map((v) => (
        <div className={"of-vch " + v.cls} key={v.cls}>
          <div className="of-vch-main">
            <span className="of-vch-k">{v.kicker}</span>
            <b className="of-vch-t">{v.title}</b>
            <span className="of-vch-n">{v.note}</span>
            <span className="of-vch-code">NTA · {v.cls.toUpperCase()}26</span>
          </div>
          <div className="of-vch-stub">
            <span className="of-vch-med">
              <Ico d={v.icon} size={22} sw={1.5} />
            </span>
            <span className="of-vch-bar" />
          </div>
          <span className="of-vch-shine" />
        </div>
      ))}
      {[1, 2, 3, 4, 5].map((n) => (
        <span className={"of-twk t" + n} key={n}>
          <Ico d={I.spark} size={n % 2 ? 14 : 10} fill="currentColor" />
        </span>
      ))}
    </div>
  );
}

const CLAIM = [
  {
    n: "01",
    icon: I.form,
    t: "Pick your offer",
    d: "Choose the reward you're going for and check what it takes to qualify.",
  },
  {
    n: "02",
    icon: I.wa,
    t: "Tell us you're in",
    d: "Message the team on WhatsApp so we can register you against that offer.",
  },
  {
    n: "03",
    icon: I.check,
    t: "Hit the milestone",
    d: "Complete whatever the offer asks — we'll keep you posted on where you are.",
  },
  {
    n: "04",
    icon: I.gift,
    t: "Claim your reward",
    d: "Once you qualify we verify it and arrange delivery or the booking directly with you.",
  },
];

const FAQ = [
  {
    q: "Who can take part in an offer?",
    a: "Anyone enrolled with the academy or registered as a Sub IB partner, unless the offer says otherwise. Some rewards are restricted by country — we'll tell you upfront if yours is affected.",
  },
  {
    q: "Can I be on more than one offer at a time?",
    a: "Usually yes, as long as the qualifying conditions are separate. What you can't do is count the same milestone twice toward two different rewards.",
  },
  {
    q: "How long does the reward take to arrive?",
    a: "Physical items typically ship within two to three weeks of verification. Travel rewards depend on dates and availability, so we plan those with you directly.",
  },
  {
    q: "What if the offer ends before I qualify?",
    a: "Progress made during a live offer counts up to its end date. If you're close when one closes, talk to us — we look at those case by case rather than applying a hard cutoff.",
  },
  {
    q: "Can I take cash instead?",
    a: "No. Rewards are the item or experience described and aren't exchangeable for cash or credit.",
  },
  {
    q: "Are these offers guaranteed to run?",
    a: "Offers run for the dates shown and can be withdrawn or amended if circumstances require. Anything you've already qualified for is honoured.",
  },
];

export default function Offers() {
  const root = useRef(null);
  const [promos, setPromos] = useState([]);
  const [state, setState] = useState("loading");
  const [open, setOpen] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [bad, setBad] = useState({});

  useEffect(() => {
    let alive = true;
    api
      .get("/api/promotions")
      .then((rows) => {
        if (!alive) return;
        setPromos(Array.isArray(rows) ? rows : []);
        setState("ok");
      })
      .catch(() => alive && setState("error"));
    return () => {
      alive = false;
    };
  }, []);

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
  }, [state, promos]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const markBad = (id) => () => setBad((b) => ({ ...b, [id]: true }));
  const [lead, ...rest] = promos;
  const openIdx = open ? promos.findIndex((p) => p.id === open.id) : 0;
  const paras = (open?.description || "")
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="of" ref={root}>
      <style>{CSS}</style>

      {/* ═══════════ HERO ═══════════ */}
      <section className="of-hero">
        <span className="of-hero-pat" aria-hidden="true" />
        <span className="of-glow" aria-hidden="true" />

        <div className="of-wrap of-hero-in">
          <div className="of-hero-txt">
            <span className="of-kick">
              <Ico d={I.ticket} size={14} />
              Rewards &amp; offers
            </span>
            <h1>
              Go further.
              <br />
              <em>Get rewarded.</em>
            </h1>
            <p>
              Real rewards for the people who put the work in — students who
              finish what they start, and partners who build something that
              lasts.
            </p>

            <div className="of-hero-acts">
              <a href="#of-live" className="of-btn gold">
                See live offers <Ico d={I.down} size={15} />
              </a>
              <a
                href={WA_URL}
                className="of-btn wa"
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
                Ask about an offer
              </a>
            </div>

            {state === "ok" && promos.length > 0 && (
              <span className="of-hero-count">
                <i aria-hidden="true" />
                {promos.length} offer{promos.length === 1 ? "" : "s"} running
                right now
              </span>
            )}
          </div>

          <HeroVisual />
        </div>
      </section>

      {/* ═══════════ LIVE OFFERS ═══════════ */}
      <section className="of-live" id="of-live">
        <div className="of-wrap">
          <header className="of-head" data-rv>
            <div>
              <span className="of-sep left">
                <i aria-hidden="true" />
                Live right now
              </span>
              <h2>
                What's <em>on the table</em>
              </h2>
            </div>
            <p>
              Offers change through the year. What you see here is what's
              running today.
            </p>
          </header>

          {state === "loading" && (
            <div className="of-grid">
              {Array.from({ length: 3 }).map((_, i) => (
                <div className="of-skel" key={i} />
              ))}
            </div>
          )}

          {state === "error" && (
            <div className="of-msg">
              <span className="of-msg-i err">
                <Ico d={I.alert} size={22} />
              </span>
              <h3>Couldn't load the offers</h3>
              <p>
                Something went wrong reaching the server. Please refresh, or
                message us and we'll tell you what's running.
              </p>
              <a
                className="of-btn wa"
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask on WhatsApp
              </a>
            </div>
          )}

          {state === "ok" && promos.length === 0 && (
            <div className="of-empty" data-rv>
              <div className="of-empty-tix">
                <Art i={0} label="Coming soon" />
                <span className="of-empty-seal">
                  <Ico d={I.clock} size={15} sw={2} />
                  Next offer loading
                </span>
              </div>
              <div className="of-empty-txt">
                <h3>No offers running today</h3>
                <p>
                  New rewards are added through the year. Message us and you'll
                  hear about the next one before it goes live.
                </p>
                <a
                  className="of-btn gold"
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get notified first <Ico d={I.arrow} size={15} />
                </a>
              </div>
            </div>
          )}

          {state === "ok" && lead && (
            <>
              {/* featured — a wide ticket */}
              <article className="of-lead" data-rv>
                <div className="of-lead-media">
                  <Media
                    p={lead}
                    i={0}
                    big
                    bad={bad[lead.id]}
                    onBad={markBad(lead.id)}
                  />
                  <span className="of-feat">
                    <Ico d={I.fire} size={12} />
                    Featured offer
                  </span>
                </div>

                <div className="of-lead-txt">
                  <div className="of-chips">
                    {daysLeft(lead.ends_on) !== null &&
                      daysLeft(lead.ends_on) <= 7 && (
                        <span className="of-chip hot">
                          <i aria-hidden="true" />
                          Ending soon
                        </span>
                      )}
                    {isNew(lead.starts_on) && (
                      <span className="of-chip new">New</span>
                    )}
                  </div>

                  <h3>{lead.title}</h3>
                  {lead.description && (
                    <p>{lead.description.split(/\n\s*\n/)[0]}</p>
                  )}

                  <Countdown ends={lead.ends_on} />

                  <div className="of-lead-foot">
                    <button
                      type="button"
                      className="of-btn gold"
                      onClick={() => setOpen(lead)}
                    >
                      Full details <Ico d={I.arrow} size={15} />
                    </button>
                    {(lead.starts_on || lead.ends_on) && (
                      <span className="of-dates">
                        <Ico d={I.cal} size={13} />
                        {lead.ends_on
                          ? `Until ${fmtDate(lead.ends_on)}`
                          : `From ${fmtDate(lead.starts_on)}`}
                      </span>
                    )}
                  </div>
                </div>
                <span className="of-shine" aria-hidden="true" />
              </article>

              {/* the rest — ticket cards */}
              {rest.length > 0 && (
                <div className="of-grid">
                  {rest.map((p, i) => {
                    const dl = daysLeft(p.ends_on);
                    return (
                      <article
                        className="of-card"
                        key={p.id}
                        data-rv
                        style={{ transitionDelay: `${i * 80}ms` }}
                      >
                        <div className="of-card-media">
                          <Media
                            p={p}
                            i={i + 1}
                            bad={bad[p.id]}
                            onBad={markBad(p.id)}
                          />
                          {dl !== null && dl <= 7 ? (
                            <span className="of-tag hot">
                              {dl <= 1 ? "Last day" : `${dl} days left`}
                            </span>
                          ) : isNew(p.starts_on) ? (
                            <span className="of-tag new">New</span>
                          ) : null}
                        </div>

                        <div className="of-card-txt">
                          <h3>{p.title}</h3>
                          {p.description && (
                            <p>
                              {p.description
                                .replace(/\s+/g, " ")
                                .trim()
                                .slice(0, 120)}
                              {p.description.length > 120 ? "…" : ""}
                            </p>
                          )}

                          <div className="of-card-foot">
                            <span className="of-dates">
                              <Ico d={p.ends_on ? I.cal : I.check} size={12} />
                              {p.ends_on
                                ? `Until ${fmtDate(p.ends_on)}`
                                : "Ongoing"}
                            </span>
                            <button
                              type="button"
                              className="of-more"
                              onClick={() => setOpen(p)}
                            >
                              Details <Ico d={I.arrow} size={13} />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ═══════════ HOW TO CLAIM ═══════════ */}
      <section className="of-claim">
        <div className="of-wrap">
          <header className="of-head center" data-rv>
            <span className="of-sep">
              <i aria-hidden="true" />
              How it works
              <i aria-hidden="true" />
            </span>
            <h2>
              Four steps to <em>claiming yours</em>
            </h2>
          </header>

          <div className="of-steps">
            <span className="of-steps-rail" aria-hidden="true" />
            {CLAIM.map((s, i) => (
              <article
                className="of-step"
                key={s.n}
                data-rv
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <span className="of-step-i">
                  <Ico d={s.icon} size={21} />
                  <b>{s.n}</b>
                </span>
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section className="of-faq">
        <div className="of-wrap of-faq-grid">
          <div data-rv>
            <span className="of-sep left">
              <i aria-hidden="true" />
              Before you start
            </span>
            <h2>
              Offer <em>questions</em>
            </h2>
            <p className="of-faq-lead">
              Anything not covered here, ask the team and you'll get a straight
              answer.
            </p>
            <a
              className="of-btn wa"
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask on WhatsApp <Ico d={I.arrow} size={15} />
            </a>
          </div>

          <div className="of-faqs" data-rv style={{ transitionDelay: "80ms" }}>
            {FAQ.map((f, i) => (
              <div
                className={"of-faq-i" + (openFaq === i ? " on" : "")}
                key={f.q}
              >
                <button
                  type="button"
                  className="of-faq-q"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <Ico d={I.chev} size={17} />
                </button>
                <div className="of-faq-a">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CLOSE ═══════════ */}
      <section className="of-close">
        <div className="of-wrap">
          <div className="of-cta" data-rv>
            <span className="of-cta-i">
              <Ico d={I.trophy} size={24} />
            </span>
            <div className="of-cta-t">
              <b>The rewards are the by-product.</b>
              <small>
                Learn the system properly and the milestones take care of
                themselves.
              </small>
            </div>
            <Link to="/free-learning" className="of-btn gold">
              Start learning free <Ico d={I.arrow} size={15} />
            </Link>
          </div>

          <aside className="of-risk" data-rv>
            <span className="of-risk-i">
              <Ico d={I.alert} size={18} />
            </span>
            <div>
              <strong>Offer terms</strong>
              {/* TODO: have this reviewed by your compliance adviser */}
              <p>
                All offers run subject to the dates and conditions shown and to
                the full terms provided when you register for one. Rewards are
                not exchangeable for cash or credit, cannot be transferred, and
                availability may be restricted in certain countries. Nishkam
                Trading Academy may amend or withdraw an offer where
                circumstances require, though anything already qualified for
                will be honoured. Nothing on this page is an inducement to trade
                or a promise of any trading outcome — trading leveraged products
                carries a high risk of loss.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* ═══════════ DETAIL MODAL ═══════════ */}
      {open && (
        <div
          className="of-modal"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(null)}
        >
          <div className="of-modal-in" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="of-modal-x"
              onClick={() => setOpen(null)}
              aria-label="Close"
            >
              <Ico d={I.close} size={19} sw={2} />
            </button>

            <div className="of-modal-media">
              <Media
                p={open}
                i={Math.max(openIdx, 0)}
                big
                bad={bad[open.id]}
                onBad={markBad(open.id)}
              />
            </div>

            <div className="of-modal-body">
              <h3>{open.title}</h3>

              <div className="of-modal-meta">
                {open.starts_on && (
                  <span>
                    <Ico d={I.cal} size={13} />
                    From {fmtDate(open.starts_on)}
                  </span>
                )}
                {open.ends_on ? (
                  <span>
                    <Ico d={I.clock} size={13} />
                    Until {fmtDate(open.ends_on)}
                  </span>
                ) : (
                  <span>
                    <Ico d={I.check} size={13} />
                    Ongoing offer
                  </span>
                )}
              </div>

              {paras.length > 0 ? (
                paras.map((p, i) => <p key={i}>{p}</p>)
              ) : (
                <p className="of-modal-empty">
                  Full details are being finalised — message us and we'll walk
                  you through it.
                </p>
              )}

              <div className="of-modal-acts">
                <a
                  className="of-btn wa full"
                  href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi, I'd like to register for the "${open.title}" offer.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Register for this offer
                </a>
                <p className="of-modal-fine">
                  Full terms are provided when you register. Rewards aren't
                  exchangeable for cash.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const CSS = `
.of{
  --gold:#E8A93C;--gold-dim:#C98F26;--gold-lit:#FFD98A;
  --void:#08080B;--void-2:#0E0E14;--card:#13121A;
  --paper:#EEEBE4;--mute:#8E8A82;--dim:#66635D;
  --wa:#25D366;--wa-2:#1DA851;
  --hot:#E0764B;--up:#4CC98A;
  --ld:rgba(255,255,255,.075);--lg:rgba(232,169,60,.26);
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;
  --ez:cubic-bezier(.22,.7,.3,1);
  font-family:var(--fh);background:var(--void);color:var(--paper);
}
.of *{font-family:inherit;box-sizing:border-box;}
.of-wrap{max-width:1300px;margin:0 auto;padding:0 clamp(18px,3.4vw,48px);
  position:relative;z-index:2;}
.of em{font-style:normal;color:var(--gold);}
.of a{text-decoration:none;color:inherit;}
.of :focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:8px;}

[data-rv]{opacity:0;transform:translateY(24px);
  transition:opacity .8s var(--ez),transform .8s var(--ez);}
[data-rv].in{opacity:1;transform:none;}

/* ── shared ── */
.of-kick{display:inline-flex;align-items:center;gap:9px;margin-bottom:16px;
  padding:7px 17px;border-radius:100px;
  background:rgba(232,169,60,.12);border:1px solid var(--lg);
  font-size:10px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold);}
.of-sep{display:inline-flex;align-items:center;gap:12px;margin-bottom:14px;
  font-size:10px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;
  color:var(--gold);}
.of-sep i{width:26px;height:1px;background:linear-gradient(90deg,transparent,var(--gold));}
.of-sep i:last-child{background:linear-gradient(90deg,var(--gold),transparent);}
.of-sep.left i:first-child{background:linear-gradient(90deg,var(--gold),transparent);}

.of-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;
  flex-wrap:wrap;margin-bottom:clamp(26px,3.2vw,40px);}
.of-head h2{margin:0;font-size:clamp(1.6rem,3.2vw,2.5rem);font-weight:800;
  line-height:1.1;letter-spacing:-.035em;color:#FFF;text-wrap:balance;}
.of-head>p{margin:0;font-size:13.5px;line-height:1.75;color:var(--mute);max-width:38ch;}
.of-head.center{display:block;text-align:center;max-width:660px;margin-inline:auto;}
.of-head.center h2{margin-bottom:0;}

.of-btn{position:relative;overflow:hidden;isolation:isolate;
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  padding:14px 28px;border-radius:9px;border:1.5px solid transparent;cursor:pointer;
  font-family:var(--fh);font-size:12.5px;font-weight:700;letter-spacing:.03em;
  white-space:nowrap;
  transition:transform .3s,box-shadow .3s,background .3s,color .3s,border-color .3s,filter .3s;}
.of-btn.full{width:100%;}
.of-btn svg{transition:transform .3s;flex-shrink:0;}
.of-btn:hover svg{transform:translateX(3px);}
.of-btn.gold{background:linear-gradient(135deg,#FFD98A,#E8A93C 52%,#C08420);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.8),inset 0 1px 0 rgba(255,255,255,.45);}
.of-btn.gold::before{content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.7) 50%,transparent 62%);
  transform:translateX(-130%);transition:transform .85s var(--ez);}
.of-btn.gold:hover{transform:translateY(-2px);box-shadow:0 16px 34px -12px rgba(232,169,60,.95);}
.of-btn.gold:hover::before{transform:translateX(130%);}
.of-btn.wa{background:linear-gradient(135deg,var(--wa),var(--wa-2));color:#FFF;
  box-shadow:0 10px 24px -12px rgba(37,211,102,.85);}
.of-btn.wa:hover{transform:translateY(-2px);filter:brightness(1.07);}
.of-btn.wa:hover svg{transform:none;}

/* ══════════ GENERATED ARTWORK ══════════ */
.of-art{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;}
.of-art.a1{background:
  radial-gradient(120% 90% at 18% 0%,rgba(232,169,60,.36),transparent 56%),
  linear-gradient(150deg,#1D170E,#0B0A0D 72%);}
.of-art.a2{background:
  radial-gradient(90% 80% at 85% 100%,rgba(232,169,60,.32),transparent 60%),
  linear-gradient(135deg,#221A0C,#0C0B0E 64%);}
.of-art.a3{background:
  radial-gradient(70% 70% at 50% 50%,rgba(232,169,60,.3),transparent 66%),
  linear-gradient(170deg,#16120B,#0A090C);}

.of-art-pat{position:absolute;inset:0;pointer-events:none;
  -webkit-mask-image:radial-gradient(circle at 50% 50%,#000 18%,transparent 76%);
          mask-image:radial-gradient(circle at 50% 50%,#000 18%,transparent 76%);}
.a1 .of-art-pat{background:repeating-radial-gradient(circle at 50% 50%,
  rgba(232,169,60,.16) 0 1px,transparent 1px 20px);}
.a2 .of-art-pat{background:repeating-linear-gradient(135deg,
  rgba(232,169,60,.12) 0 1px,transparent 1px 15px);}
.a3 .of-art-pat{background:repeating-conic-gradient(from 0deg at 50% 50%,
  rgba(232,169,60,.13) 0 3deg,transparent 3deg 15deg);
  animation:ofSpin 60s linear infinite;}

.of-art-med{position:relative;z-index:2;display:grid;place-items:center;
  width:76px;height:76px;border-radius:50%;color:var(--gold-lit);
  background:radial-gradient(circle at 50% 30%,#241C0F,#0B0A0C 70%);
  box-shadow:
    0 0 0 1.5px rgba(232,169,60,.7),
    0 0 0 8px rgba(232,169,60,.07),
    0 0 44px -6px rgba(232,169,60,.8);
  animation:ofBob 5s ease-in-out infinite;}
.of-art.big .of-art-med{width:112px;height:112px;
  box-shadow:
    0 0 0 1.5px rgba(232,169,60,.75),
    0 0 0 12px rgba(232,169,60,.07),
    0 0 0 24px rgba(232,169,60,.035),
    0 0 70px -8px rgba(232,169,60,.85);}
.of-art-lbl{position:absolute;left:16px;bottom:14px;z-index:2;
  font-size:8.5px;font-weight:800;letter-spacing:.3em;text-transform:uppercase;
  color:rgba(255,217,138,.5);}
@keyframes ofBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes ofSpin{to{transform:rotate(360deg)}}

.of-media-img{position:absolute;inset:0;width:100%;height:100%;
  object-fit:cover;display:block;transition:transform .7s var(--ez);}

/* ══════════ HERO ══════════ */
.of-hero{position:relative;overflow:hidden;
  background:
    radial-gradient(900px 520px at 78% 40%,rgba(232,169,60,.13),transparent 64%),
    linear-gradient(170deg,#0E0D12,#08080B 70%);
  padding:clamp(50px,7vw,100px) 0 clamp(48px,6vw,92px);
  border-bottom:1px solid var(--ld);}
.of-hero-pat{position:absolute;inset:0;pointer-events:none;opacity:.55;
  background-image:
    linear-gradient(rgba(232,169,60,.045) 1px,transparent 1px),
    linear-gradient(90deg,rgba(232,169,60,.045) 1px,transparent 1px);
  background-size:64px 64px;
  -webkit-mask-image:radial-gradient(ellipse 70% 70% at 72% 50%,#000,transparent);
          mask-image:radial-gradient(ellipse 70% 70% at 72% 50%,#000,transparent);}
.of-glow{position:absolute;top:-20%;right:4%;width:600px;height:600px;
  border-radius:50%;pointer-events:none;z-index:1;
  background:radial-gradient(circle,rgba(232,169,60,.16),transparent 66%);filter:blur(80px);}

.of-hero-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.95fr);
  gap:clamp(28px,3.6vw,56px);align-items:center;}
.of-hero-txt{max-width:560px;}
.of-hero h1{margin:0 0 16px;font-size:clamp(2.3rem,5.4vw,4rem);font-weight:800;
  line-height:1;letter-spacing:-.045em;color:#FFF;}
.of-hero-txt>p{margin:0 0 clamp(24px,3vw,34px);max-width:46ch;
  font-size:clamp(13.5px,1.05vw,15px);line-height:1.8;color:#B4B0A8;}
.of-hero-acts{display:flex;gap:11px;flex-wrap:wrap;margin-bottom:22px;}
.of-hero-count{display:inline-flex;align-items:center;gap:9px;
  font-size:11.5px;font-weight:600;color:var(--gold-lit);}
.of-hero-count i{width:6px;height:6px;border-radius:50%;background:var(--up);
  box-shadow:0 0 0 0 rgba(76,201,138,.75);animation:ofBlip 2.2s ease-out infinite;}
@keyframes ofBlip{70%{box-shadow:0 0 0 7px rgba(76,201,138,0)}100%{box-shadow:0 0 0 0 rgba(76,201,138,0)}}

/* ── voucher stack ── */
.of-vis{position:relative;height:clamp(300px,34vw,420px);}
.of-vis-glow{position:absolute;inset:18% 14%;border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,rgba(232,169,60,.28),transparent 66%);filter:blur(40px);}
.of-vis-ring{position:absolute;inset:4% 10%;border-radius:50%;pointer-events:none;
  border:1px dashed rgba(232,169,60,.2);animation:ofSpin 50s linear infinite;}

.of-vch{position:absolute;width:min(360px,80%);aspect-ratio:1.8;
  display:grid;grid-template-columns:1fr 32%;overflow:hidden;
  border-radius:18px;
  background:linear-gradient(135deg,#221A0E,#100E12 62%);
  border:1px solid rgba(232,169,60,.42);
  box-shadow:0 34px 70px -34px rgba(0,0,0,.95);
  /* punched notches at the tear line */
  -webkit-mask:
    radial-gradient(circle at 68% 0,transparent 12px,#000 12.5px) top/100% 51% no-repeat,
    radial-gradient(circle at 68% 100%,transparent 12px,#000 12.5px) bottom/100% 51% no-repeat;
          mask:
    radial-gradient(circle at 68% 0,transparent 12px,#000 12.5px) top/100% 51% no-repeat,
    radial-gradient(circle at 68% 100%,transparent 12px,#000 12.5px) bottom/100% 51% no-repeat;}
.of-vch.v1{left:4%;top:32%;z-index:3;transform:rotate(-6deg);
  animation:ofFloat1 7s ease-in-out infinite;}
.of-vch.v2{right:0;top:4%;z-index:2;opacity:.8;transform:rotate(7deg);
  animation:ofFloat2 8.5s ease-in-out .6s infinite;}
.of-vch.v3{left:18%;bottom:0;z-index:1;opacity:.55;transform:rotate(2deg);
  animation:ofFloat3 10s ease-in-out 1.2s infinite;}
@keyframes ofFloat1{0%,100%{transform:rotate(-6deg) translateY(0)}50%{transform:rotate(-4deg) translateY(-12px)}}
@keyframes ofFloat2{0%,100%{transform:rotate(7deg) translateY(0)}50%{transform:rotate(9deg) translateY(-10px)}}
@keyframes ofFloat3{0%,100%{transform:rotate(2deg) translateY(0)}50%{transform:rotate(0deg) translateY(-8px)}}

.of-vch-main{position:relative;display:flex;flex-direction:column;justify-content:center;
  gap:5px;padding:18px 16px 18px 22px;}
.of-vch-k{font-size:8.5px;font-weight:800;letter-spacing:.24em;text-transform:uppercase;
  color:var(--gold-dim);}
.of-vch-t{font-size:clamp(15px,1.6vw,20px);font-weight:800;line-height:1.1;
  letter-spacing:-.03em;color:#FFF;}
.of-vch-n{font-size:10.5px;color:var(--mute);}
.of-vch-code{margin-top:8px;font-size:8.5px;font-weight:700;letter-spacing:.2em;
  color:rgba(255,217,138,.42);font-variant-numeric:tabular-nums;}
.of-vch-stub{position:relative;display:flex;flex-direction:column;align-items:center;
  justify-content:center;gap:12px;
  border-left:1.5px dashed rgba(232,169,60,.38);
  background:linear-gradient(180deg,rgba(232,169,60,.1),rgba(232,169,60,.02));}
.of-vch-med{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;
  color:#1A1203;background:linear-gradient(140deg,#FFE7B0,#E8A93C 55%,#B8801F);
  box-shadow:0 0 22px -4px rgba(232,169,60,.95);}
.of-vch-bar{width:58%;height:18px;opacity:.5;
  background:repeating-linear-gradient(90deg,var(--gold-lit) 0 1.5px,transparent 1.5px 3px,
    var(--gold-lit) 3px 4px,transparent 4px 6.5px);}
.of-vch-shine{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(105deg,transparent 35%,rgba(255,231,176,.22) 50%,transparent 65%);
  transform:translateX(-120%);animation:ofSweep 5.5s ease-in-out infinite;}
.of-vch.v2 .of-vch-shine{animation-delay:1.8s;}
.of-vch.v3 .of-vch-shine{animation-delay:3.4s;}
@keyframes ofSweep{0%,55%{transform:translateX(-120%)}85%,100%{transform:translateX(120%)}}

.of-twk{position:absolute;z-index:4;color:var(--gold-lit);pointer-events:none;
  filter:drop-shadow(0 0 6px rgba(255,217,138,.9));animation:ofTwk 3.2s ease-in-out infinite;}
.of-twk.t1{top:10%;left:10%;}
.of-twk.t2{top:26%;right:6%;animation-delay:.8s;}
.of-twk.t3{bottom:14%;right:18%;animation-delay:1.6s;}
.of-twk.t4{bottom:6%;left:6%;animation-delay:2.2s;}
.of-twk.t5{top:52%;left:48%;animation-delay:1.1s;}
@keyframes ofTwk{0%,100%{opacity:.15;transform:scale(.6)}50%{opacity:1;transform:scale(1)}}

/* ══════════ LIVE OFFERS ══════════ */
.of-live{padding:clamp(48px,6vw,88px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);}

/* featured: a wide ticket, tear line at 52% */
.of-lead{position:relative;display:grid;grid-template-columns:52% 48%;overflow:hidden;
  border-radius:22px;
  background:linear-gradient(158deg,#1A1812,#0E0D13);
  border:1px solid rgba(232,169,60,.4);
  box-shadow:0 44px 96px -46px rgba(0,0,0,.95);
  -webkit-mask:
    radial-gradient(circle at 52% 0,transparent 16px,#000 16.5px) top/100% 51% no-repeat,
    radial-gradient(circle at 52% 100%,transparent 16px,#000 16.5px) bottom/100% 51% no-repeat;
          mask:
    radial-gradient(circle at 52% 0,transparent 16px,#000 16.5px) top/100% 51% no-repeat,
    radial-gradient(circle at 52% 100%,transparent 16px,#000 16.5px) bottom/100% 51% no-repeat;}
.of-lead-media{position:relative;min-height:clamp(280px,30vw,380px);overflow:hidden;}
.of-lead:hover .of-media-img{transform:scale(1.04);}
.of-feat{position:absolute;top:18px;left:18px;z-index:3;
  display:inline-flex;align-items:center;gap:7px;
  padding:7px 15px;border-radius:8px;background:var(--gold);color:#1A1203;
  font-size:9.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;
  box-shadow:0 8px 20px -8px rgba(232,169,60,.9);}

.of-lead-txt{position:relative;display:flex;flex-direction:column;justify-content:center;
  padding:clamp(26px,3.2vw,46px);
  border-left:1.5px dashed rgba(232,169,60,.34);}
.of-chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;min-height:0;}
.of-chip{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:100px;
  font-size:9.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;}
.of-chip.hot{background:rgba(224,118,75,.14);border:1px solid rgba(224,118,75,.4);color:var(--hot);}
.of-chip.hot i{width:5px;height:5px;border-radius:50%;background:var(--hot);
  animation:ofPulse 1.6s ease-in-out infinite;}
.of-chip.new{background:rgba(76,201,138,.12);border:1px solid rgba(76,201,138,.36);color:var(--up);}
@keyframes ofPulse{50%{opacity:.3}}
.of-lead-txt h3{margin:0 0 12px;font-size:clamp(1.5rem,2.8vw,2.3rem);font-weight:800;
  line-height:1.12;letter-spacing:-.035em;color:#FFF;}
.of-lead-txt>p{margin:0 0 22px;font-size:13.5px;line-height:1.78;color:var(--mute);max-width:46ch;}
.of-shine{position:absolute;inset:0;pointer-events:none;z-index:4;
  background:linear-gradient(105deg,transparent 40%,rgba(255,231,176,.07) 50%,transparent 60%);
  transform:translateX(-100%);transition:transform 1.2s var(--ez);}
.of-lead:hover .of-shine{transform:translateX(100%);}

/* countdown */
.of-cd{margin-bottom:24px;}
.of-cd-l{display:inline-flex;align-items:center;gap:7px;margin-bottom:10px;
  font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:var(--gold-dim);}
.of-cd-u{display:flex;gap:8px;}
.of-cd-b{display:flex;flex-direction:column;align-items:center;gap:3px;
  min-width:58px;padding:11px 8px;border-radius:10px;
  background:rgba(0,0,0,.42);border:1px solid rgba(232,169,60,.18);}
.of-cd-b b{font-size:21px;font-weight:800;letter-spacing:-.03em;color:var(--gold-lit);
  font-variant-numeric:tabular-nums;line-height:1;}
.of-cd-b i{font-style:normal;font-size:8.5px;font-weight:700;
  letter-spacing:.14em;text-transform:uppercase;color:var(--dim);}

.of-lead-foot{display:flex;align-items:center;gap:16px;flex-wrap:wrap;}
.of-dates{display:inline-flex;align-items:center;gap:7px;
  font-size:11.5px;font-weight:500;color:var(--dim);}
.of-dates svg{color:var(--gold-dim);flex-shrink:0;}

/* ticket cards — tear line 170px from the top */
.of-grid{display:grid;grid-template-columns:repeat(3,1fr);
  gap:clamp(14px,1.8vw,22px);margin-top:clamp(18px,2.2vw,26px);}
.of-card{position:relative;display:flex;flex-direction:column;overflow:hidden;border-radius:18px;
  background:linear-gradient(170deg,#17151A,#0D0C11);
  border:1px solid rgba(232,169,60,.22);
  transition:transform .38s var(--ez),border-color .38s;
  -webkit-mask:
    radial-gradient(circle at 0 170px,transparent 11px,#000 11.5px) left/51% 100% no-repeat,
    radial-gradient(circle at 100% 170px,transparent 11px,#000 11.5px) right/51% 100% no-repeat;
          mask:
    radial-gradient(circle at 0 170px,transparent 11px,#000 11.5px) left/51% 100% no-repeat,
    radial-gradient(circle at 100% 170px,transparent 11px,#000 11.5px) right/51% 100% no-repeat;}
.of-card:hover{transform:translateY(-6px);border-color:rgba(232,169,60,.55);}
.of-card:hover .of-media-img{transform:scale(1.06);}
.of-card-media{position:relative;height:170px;overflow:hidden;flex-shrink:0;}
.of-tag{position:absolute;top:12px;right:12px;z-index:3;
  padding:5px 12px;border-radius:7px;
  font-size:9px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;}
.of-tag.hot{background:var(--hot);color:#1A0D06;box-shadow:0 8px 18px -8px rgba(224,118,75,.9);}
.of-tag.new{background:var(--up);color:#06170E;box-shadow:0 8px 18px -8px rgba(76,201,138,.9);}

.of-card-txt{display:flex;flex-direction:column;flex:1;
  padding:clamp(18px,1.9vw,24px);
  border-top:1.5px dashed rgba(232,169,60,.3);}
.of-card-txt h3{margin:0 0 9px;font-size:15.5px;font-weight:700;
  line-height:1.32;letter-spacing:-.02em;color:#FFF;}
.of-card-txt>p{margin:0 0 18px;flex:1;font-size:12.5px;line-height:1.72;color:var(--mute);}
.of-card-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;}
.of-more{display:inline-flex;align-items:center;gap:7px;cursor:pointer;
  background:none;border:0;padding:0;
  font-family:var(--fh);font-size:11.5px;font-weight:700;color:var(--gold);}
.of-more svg{transition:transform .3s;}
.of-more:hover svg{transform:translateX(3px);}

/* empty state — a sealed ticket */
.of-empty{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);
  gap:clamp(24px,3.4vw,48px);align-items:center;
  max-width:860px;margin:clamp(10px,2vw,24px) auto 0;}
.of-empty-tix{position:relative;aspect-ratio:1;border-radius:20px;overflow:hidden;
  border:1px solid rgba(232,169,60,.3);}
.of-empty-seal{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:3;
  display:inline-flex;align-items:center;gap:8px;white-space:nowrap;
  padding:7px 15px;border-radius:100px;
  background:rgba(10,9,12,.72);border:1px solid rgba(232,169,60,.4);backdrop-filter:blur(8px);
  font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-lit);}
.of-empty-txt h3{margin:0 0 10px;font-size:clamp(1.3rem,2.4vw,1.8rem);font-weight:800;
  letter-spacing:-.03em;color:#FFF;}
.of-empty-txt p{margin:0 0 22px;font-size:13.5px;line-height:1.78;color:var(--mute);max-width:44ch;}

/* error */
.of-msg{max-width:430px;margin:clamp(24px,4vw,54px) auto;text-align:center;}
.of-msg-i{display:grid;place-items:center;width:62px;height:62px;margin:0 auto 18px;
  border-radius:50%;color:var(--gold);
  background:rgba(232,169,60,.1);border:1px solid var(--lg);}
.of-msg-i.err{color:#E06B6B;background:rgba(224,107,107,.09);border-color:rgba(224,107,107,.3);}
.of-msg h3{margin:0 0 10px;font-size:1.15rem;font-weight:800;letter-spacing:-.02em;color:#FFF;}
.of-msg p{margin:0 0 20px;font-size:13px;line-height:1.75;color:var(--mute);}

.of-skel{border-radius:18px;height:320px;border:1px solid var(--ld);
  background:linear-gradient(90deg,rgba(255,255,255,.03),rgba(255,255,255,.07),rgba(255,255,255,.03));
  background-size:200% 100%;animation:ofShim 1.4s linear infinite;}
@keyframes ofShim{from{background-position:200% 0}to{background-position:-200% 0}}

/* ══════════ CLAIM STEPS ══════════ */
.of-claim{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.of-claim .of-head{margin-bottom:clamp(34px,4vw,52px);}
.of-steps{position:relative;display:grid;grid-template-columns:repeat(4,1fr);
  gap:clamp(12px,1.4vw,20px);}
.of-steps-rail{position:absolute;top:32px;left:11%;right:11%;height:1px;z-index:0;
  background:repeating-linear-gradient(90deg,rgba(232,169,60,.5) 0 6px,transparent 6px 12px);}
.of-step{position:relative;z-index:2;text-align:center;padding:0 8px;}
.of-step-i{position:relative;display:grid;place-items:center;
  width:64px;height:64px;margin:0 auto 16px;border-radius:50%;
  background:radial-gradient(circle at 50% 28%,#191510,#0A090B);
  border:1.5px solid rgba(232,169,60,.6);color:var(--gold);
  box-shadow:0 0 0 6px rgba(14,14,20,.94),0 0 26px -6px rgba(232,169,60,.6);
  transition:transform .34s var(--ez),border-color .34s;}
.of-step:hover .of-step-i{transform:translateY(-4px);border-color:var(--gold);}
.of-step-i b{position:absolute;right:-4px;bottom:-4px;
  display:grid;place-items:center;width:24px;height:24px;border-radius:50%;
  background:var(--gold);color:#1A1203;font-size:10px;font-weight:800;
  box-shadow:0 4px 12px -3px rgba(232,169,60,.9);}
.of-step h3{margin:0 0 8px;font-size:14.5px;font-weight:700;letter-spacing:-.02em;color:#FFF;}
.of-step p{margin:0;font-size:12px;line-height:1.7;color:var(--mute);}

/* ══════════ FAQ ══════════ */
.of-faq{padding:clamp(48px,6vw,88px) 0;
  background:linear-gradient(180deg,#0B0A0E,#08080B);}
.of-faq-grid{display:grid;grid-template-columns:.9fr 1.1fr;
  gap:clamp(28px,4vw,64px);align-items:start;}
.of-faq-grid h2{margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.2rem);font-weight:800;
  line-height:1.16;letter-spacing:-.03em;color:#FFF;}
.of-faq-lead{margin:0 0 24px;font-size:13.5px;line-height:1.76;color:var(--mute);max-width:36ch;}
.of-faqs{border-top:1px solid var(--ld);}
.of-faq-i{border-bottom:1px solid var(--ld);}
.of-faq-q{display:flex;align-items:center;justify-content:space-between;gap:16px;
  width:100%;padding:17px 2px;background:none;border:0;cursor:pointer;text-align:left;
  font-family:var(--fh);font-size:13.5px;font-weight:700;letter-spacing:-.01em;
  color:var(--paper);transition:color .28s;}
.of-faq-q:hover,.of-faq-i.on .of-faq-q{color:var(--gold);}
.of-faq-q svg{flex-shrink:0;color:var(--gold-dim);transition:transform .38s var(--ez);}
.of-faq-i.on .of-faq-q svg{transform:rotate(180deg);}
.of-faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .42s var(--ez);}
.of-faq-i.on .of-faq-a{grid-template-rows:1fr;}
.of-faq-a>div{overflow:hidden;}
.of-faq-a p{margin:0;padding:0 30px 18px 2px;font-size:13px;line-height:1.82;color:var(--mute);}

/* ══════════ CLOSE ══════════ */
.of-close{position:relative;overflow:hidden;
  padding:clamp(40px,5vw,68px) 0 clamp(50px,6vw,88px);
  background:radial-gradient(820px 380px at 50% 0%,rgba(232,169,60,.13),transparent 66%),var(--void);}
.of-cta{display:flex;align-items:center;gap:clamp(16px,2.2vw,28px);flex-wrap:wrap;
  padding:clamp(22px,2.6vw,32px);border-radius:18px;
  background:linear-gradient(120deg,rgba(36,29,15,.72),rgba(13,12,16,.9));
  border:1px solid var(--lg);}
.of-cta-i{display:grid;place-items:center;width:54px;height:54px;flex-shrink:0;
  border-radius:15px;background:rgba(232,169,60,.14);
  border:1px solid rgba(232,169,60,.26);color:var(--gold);}
.of-cta-t{flex:1;min-width:220px;display:flex;flex-direction:column;gap:6px;}
.of-cta-t b{font-size:clamp(15px,1.5vw,18px);font-weight:800;letter-spacing:-.025em;color:#FFF;}
.of-cta-t small{font-size:12.5px;line-height:1.68;color:var(--mute);}

.of-risk{display:flex;gap:14px;margin-top:clamp(22px,2.6vw,32px);
  padding:clamp(18px,2.2vw,26px);border-radius:14px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);}
.of-risk-i{display:grid;place-items:center;width:36px;height:36px;flex-shrink:0;
  border-radius:11px;background:var(--gold);color:#1A1203;}
.of-risk strong{display:block;margin-bottom:8px;font-size:11px;font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--gold-lit);}
.of-risk p{margin:0;font-size:11.5px;line-height:1.9;color:var(--dim);}

/* ══════════ MODAL ══════════ */
.of-modal{position:fixed;inset:0;z-index:1200;
  display:grid;place-items:center;padding:clamp(16px,4vw,40px);
  background:rgba(4,4,6,.86);backdrop-filter:blur(8px);
  animation:ofFade .28s var(--ez);}
@keyframes ofFade{from{opacity:0}to{opacity:1}}
.of-modal-in{position:relative;width:100%;max-width:620px;
  max-height:88vh;overflow-y:auto;border-radius:20px;
  background:linear-gradient(158deg,#17161E,#0D0C11);
  border:1px solid var(--lg);
  box-shadow:0 50px 110px -50px rgba(0,0,0,.98);
  animation:ofRise .38s var(--ez);}
@keyframes ofRise{from{opacity:0;transform:translateY(24px) scale(.98)}to{opacity:1;transform:none}}
.of-modal-x{position:absolute;top:14px;right:14px;z-index:5;
  display:grid;place-items:center;width:38px;height:38px;border-radius:50%;
  cursor:pointer;background:rgba(10,9,12,.7);border:1px solid var(--ld);
  color:#FFF;backdrop-filter:blur(8px);
  transition:background .26s,transform .32s,border-color .26s;}
.of-modal-x:hover{background:var(--gold);color:#1A1203;border-color:var(--gold);transform:rotate(90deg);}
.of-modal-media{position:relative;height:clamp(190px,28vw,250px);overflow:hidden;
  border-bottom:1.5px dashed rgba(232,169,60,.3);}
.of-modal-body{padding:clamp(22px,2.6vw,32px);}
.of-modal-body h3{margin:0 0 14px;font-size:clamp(1.25rem,2.4vw,1.7rem);font-weight:800;
  line-height:1.22;letter-spacing:-.03em;color:#FFF;}
.of-modal-meta{display:flex;gap:16px;flex-wrap:wrap;
  padding-bottom:18px;margin-bottom:20px;border-bottom:1px solid var(--ld);}
.of-modal-meta span{display:inline-flex;align-items:center;gap:7px;
  font-size:11.5px;font-weight:600;color:var(--dim);}
.of-modal-meta svg{color:var(--gold-dim);flex-shrink:0;}
.of-modal-body p{margin:0 0 16px;font-size:13.5px;line-height:1.85;color:#B4B0A8;}
.of-modal-empty{font-style:italic;color:var(--dim) !important;}
.of-modal-acts{margin-top:24px;padding-top:20px;border-top:1px solid var(--ld);}
.of-modal-fine{margin:12px 0 0 !important;font-size:10.5px !important;
  line-height:1.6 !important;color:var(--dim) !important;text-align:center;}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:1080px){
  .of-hero-in{grid-template-columns:1fr;}
  .of-vis{height:300px;max-width:520px;width:100%;margin:0 auto;}
  .of-lead{grid-template-columns:1fr;
    -webkit-mask:
      radial-gradient(circle at 0 260px,transparent 14px,#000 14.5px) left/51% 100% no-repeat,
      radial-gradient(circle at 100% 260px,transparent 14px,#000 14.5px) right/51% 100% no-repeat;
            mask:
      radial-gradient(circle at 0 260px,transparent 14px,#000 14.5px) left/51% 100% no-repeat,
      radial-gradient(circle at 100% 260px,transparent 14px,#000 14.5px) right/51% 100% no-repeat;}
  .of-lead-media{min-height:0;height:260px;}
  .of-lead-txt{border-left:none;border-top:1.5px dashed rgba(232,169,60,.34);}
  .of-grid{grid-template-columns:repeat(2,1fr);}
  .of-steps{grid-template-columns:repeat(2,1fr);gap:30px 14px;}
  .of-steps-rail{display:none;}
  .of-faq-grid{grid-template-columns:1fr;gap:32px;}
}
@media (max-width:640px){
  .of-grid{grid-template-columns:1fr;}
  .of-hero-acts{flex-direction:column;}
  .of-hero-acts .of-btn{width:100%;}
  .of-vis{height:250px;}
  .of-vch{width:84%;}
  .of-head{display:block;}
  .of-head>p{margin-top:10px;}
  .of-lead{
    -webkit-mask:
      radial-gradient(circle at 0 220px,transparent 13px,#000 13.5px) left/51% 100% no-repeat,
      radial-gradient(circle at 100% 220px,transparent 13px,#000 13.5px) right/51% 100% no-repeat;
            mask:
      radial-gradient(circle at 0 220px,transparent 13px,#000 13.5px) left/51% 100% no-repeat,
      radial-gradient(circle at 100% 220px,transparent 13px,#000 13.5px) right/51% 100% no-repeat;}
  .of-lead-media{height:220px;}
  .of-cd-b{min-width:0;flex:1;}
  .of-lead-foot{flex-direction:column;align-items:stretch;}
  .of-lead-foot .of-btn{width:100%;}
  .of-empty{grid-template-columns:1fr;}
  .of-empty-tix{max-width:280px;}
  .of-steps{grid-template-columns:1fr;gap:22px;}
  .of-step{display:flex;align-items:flex-start;gap:16px;text-align:left;}
  .of-step-i{margin:0;flex-shrink:0;width:52px;height:52px;}
  .of-cta{flex-direction:column;align-items:flex-start;}
  .of-cta .of-btn{width:100%;}
  .of-risk{flex-direction:column;}
  .of-modal-in{max-height:92vh;}
}
@media (prefers-reduced-motion:reduce){
  [data-rv]{opacity:1;transform:none;}
  .of *{transition-duration:.01ms !important;animation:none !important;}
}
`;
