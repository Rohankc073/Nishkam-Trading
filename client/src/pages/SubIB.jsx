import { useEffect, useRef, useState } from "react";

/* TODO: real hero image at client/public/subib-hero.webp */
const HERO_IMG = "/subib-hero.webp";

/* paste your Apps Script deployment URL here */
const IB_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || "";

/* TODO: real number — digits only, country code first */
const WHATSAPP = "+919660082686";
const WA_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent("Hi, I'd like to know more about the Sub-IB partnership.")}`;

const I = {
  arrow: "M5 12h13M12 5l7 7-7 7",
  down: "M12 4v13M6 12l6 6 6-6",
  badge:
    "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.2 13.8L7 22l5-2.5L17 22l-1.2-8.2",
  percent:
    "M19 5L5 19M7.5 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM16.5 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  chart: "M3 3v18h18M7 15l3.5-4 3 2.5L21 7",
  mega: "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13",
  cap: "M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 3 9 3 12 0v-5",
  user: "M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M22 20v-1.5a4 4 0 0 0-3-3.9",
  users:
    "M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M22 20v-1.5a4 4 0 0 0-3-3.9M16 4.1a4 4 0 0 1 0 7.8",
  form: "M8 3h8l4 4v14H4V3h4zM15 3v5h5M8 13h8M8 17h5",
  check: "M20 6L9 17l-5-5",
  shield: "M12 22s8-3.5 8-10V5.5L12 2 4 5.5V12c0 6.5 8 10 8 10zM9 12l2 2 4-4",
  link: "M9.5 14.5l5-5M10.5 6.5l1.7-1.7a4 4 0 0 1 5.6 5.6l-1.7 1.7M13.5 17.5l-1.7 1.7a4 4 0 0 1-5.6-5.6l1.7-1.7",
  phone:
    "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z",
  wallet:
    "M3 7h15a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a1 1 0 0 1-1-1zM3 7V6a2 2 0 0 1 2-2h11M17 13h.01",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9",
  globe:
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.3 2.4 3.5 5.4 3.5 9s-1.2 6.6-3.5 9c-2.3-2.4-3.5-5.4-3.5-9S9.7 5.4 12 3z",
  quote:
    "M9 7H5.5A2.5 2.5 0 0 0 3 9.5V13h6V7zM9 13c0 2.8-1.6 4.6-4 5M21 7h-3.5A2.5 2.5 0 0 0 15 9.5V13h6V7zM21 13c0 2.8-1.6 4.6-4 5",
  chev: "M6 9l6 6 6-6",
  alert:
    "M12 9.2v4.4M12 17.2h.01M10.3 3.9L2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  lock: "M6 10h12v10H6zM9 10V7a3 3 0 0 1 6 0v3",
  trophy:
    "M8 21h8M12 17.5V21M6.5 3h11v5.5a5.5 5.5 0 0 1-11 0zM6.5 5H4a2.5 2.5 0 0 0 2.5 4.5M17.5 5H20a2.5 2.5 0 0 1-2.5 4.5",
  hand: "M7 11V6.5a1.5 1.5 0 0 1 3 0V11M10 11V5a1.5 1.5 0 0 1 3 0v6M13 11V6.5a1.5 1.5 0 0 1 3 0V13M16 9.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a7 7 0 0 1-5.5-2.7L4 14.5a1.6 1.6 0 0 1 2.4-2.1L7 13",
  pen: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7.5 18.5 3 20l1.5-4.5z",
  video:
    "M23 7l-7 5 7 5V7zM14 5H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z",
  chatGrp: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  briefcase:
    "M20 7H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1zM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18",
  target:
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  network:
    "M12 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM19 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM12 8v4M12 12l-5 4M12 12l5 4",
  bank: "M3 10h18M4 10v9M9 10v9M15 10v9M20 10v9M2 21h20M12 2.5L21.5 8h-19z",
};

const Ico = ({ d, size = 22, sw = 1.6 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth={sw}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

/* ── hero mini-benefits ── */
const QUICK = [
  {
    icon: I.badge,
    t: "Established Brand",
    d: "An academy built on knowledge and transparency.",
  },
  {
    icon: I.chart,
    t: "Earning Opportunity",
    d: "Commission on eligible client activity.",
  },
  {
    icon: I.user,
    t: "Dedicated Support",
    d: "A relationship manager and marketing help.",
  },
];

/* Verified credentials from the founder's brief */
const STATS = [
  { v: "10+", l: "Years of market experience" },
  { v: "30+", l: "Business associations" },
  { v: "2×", l: "TEDx performer" },
  { v: "2.6M+", l: "Digital community" },
];

/* Six partnership benefits — wording follows the brief */
const WHY = [
  {
    icon: I.badge,
    t: "Trusted Educational Brand",
    d: "Associate with a growing academy that focuses on knowledge, transparency, discipline and community development.",
  },
  {
    icon: I.percent,
    t: "Competitive Earning Opportunities",
    d: "Partners may earn commission based on eligible client trading activity, subject to the broker's official terms, policies and applicable regulations.",
  },
  {
    icon: I.user,
    t: "Dedicated Support",
    d: "Assistance from a dedicated relationship manager for onboarding, platform understanding and community support.",
  },
  {
    icon: I.cap,
    t: "Education for Your Community",
    d: "Eligible partner communities can receive access to trading classes, educational resources and market-learning sessions.",
  },
  {
    icon: I.mega,
    t: "Marketing Support",
    d: "Partners may receive selected promotional material, educational content and guidance to communicate professionally with their audiences.",
  },
  {
    icon: I.shield,
    t: "Transparent Partnership",
    d: "Commission structures, eligibility requirements and responsibilities are communicated clearly before the partnership begins.",
  },
];

/* Who the programme suits — from the brief */
const WHO = [
  { icon: I.cap, t: "Trading educators" },
  { icon: I.video, t: "Finance content creators" },
  { icon: I.chatGrp, t: "Community administrators" },
  { icon: I.briefcase, t: "Business consultants" },
  { icon: I.mega, t: "Digital marketers" },
  { icon: I.bank, t: "Existing IB partners" },
  { icon: I.network, t: "Professional networkers" },
  { icon: I.users, t: "Anyone with an active trader community" },
];

const STEPS = [
  {
    n: "1",
    icon: I.form,
    t: "Apply",
    d: "Submit the enquiry form with your details and an idea of your audience.",
  },
  {
    n: "2",
    icon: I.shield,
    t: "Verification",
    d: "We review your information and confirm eligibility for your region.",
  },
  {
    n: "3",
    icon: I.link,
    t: "Onboarding",
    d: "Once approved by the broker you receive your partner setup and materials.",
  },
  {
    n: "4",
    icon: I.hand,
    t: "Introduce",
    d: "Share trading education with your community through your partner link.",
  },
  {
    n: "5",
    icon: I.wallet,
    t: "Grow Together",
    d: "Commission accrues on eligible activity under the terms agreed at onboarding.",
  },
];

/* How earning works — no figures published */
const EARN = [
  {
    icon: I.wallet,
    t: "Based on eligible activity",
    d: "Commission is calculated on the eligible trading activity of clients you introduce, under the broker's official terms — not on whether their trades win or lose.",
  },
  {
    icon: I.pen,
    t: "Agreed in writing first",
    d: "Your commission structure, eligibility and responsibilities are set out clearly before you begin. Nothing is left to interpretation afterwards.",
  },
  {
    icon: I.globe,
    t: "Subject to regulation",
    d: "Rates, eligible regions and payout terms are governed by the broker's policies and the rules that apply in your jurisdiction.",
  },
];

const FAQ = [
  {
    q: "What does a Sub-IB partner actually do?",
    a: "You introduce your community to trading education and to supported market platforms. You are introducing, not advising — you must not give trade recommendations, promise returns or manage anyone's money.",
  },
  {
    q: "How is commission calculated?",
    a: "Commission is based on eligible client trading activity, under the broker's official terms and policies. Because those terms vary by region, account type and instrument, we set out your exact structure in writing during onboarding rather than publishing a figure here.",
  },
  {
    q: "Does it cost anything to apply?",
    a: "No. Applying and being onboarded carries no fee. Whether you go on to earn depends entirely on eligible activity from the people you introduce.",
  },
  {
    q: "Do I need a licence or qualification?",
    a: "Requirements vary considerably by country, and some jurisdictions restrict this activity entirely. We confirm what applies to your region during verification, but you should also check your own local rules before you begin.",
  },
  {
    q: "Can I partner from any country?",
    a: "Not all. Broker approval, jurisdictional restrictions and regulatory requirements all apply, and some regions are excluded. We'll confirm your eligibility as part of the review.",
  },
  {
    q: "What support do I get?",
    a: "A named relationship manager for onboarding and ongoing questions, selected promotional material, and access to academy educational sessions for eligible partner communities.",
  },
  {
    q: "How long does approval take?",
    a: "We aim to come back to you within two working days of your enquiry. Full onboarding also depends on the broker's own approval process, which sits outside our control.",
  },
];

const COUNTRIES = [
  "India",
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Oman",
  "Bahrain",
  "Singapore",
  "Malaysia",
  "United Kingdom",
  "Other",
];
const AUDIENCE = [
  "Under 500",
  "500 – 5,000",
  "5,000 – 50,000",
  "50,000+",
  "No audience yet",
];
const PROFILE = [
  "Trading educator",
  "Content creator",
  "Community admin",
  "Business consultant",
  "Digital marketer",
  "Existing IB partner",
  "Other",
];

function EnquiryForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: COUNTRIES[0],
    profile: PROFILE[0],
    audience: AUDIENCE[0],
    message: "",
  });
  const [state, setState] = useState("idle");
  const [errs, setErrs] = useState({});

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrs((e) => ({ ...e, [k]: "" }));
  };

  const submit = async () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Enter your full name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      e.email = "Enter a valid email";
    if (form.phone.replace(/\D/g, "").length < 7)
      e.phone = "Enter a valid phone number";
    setErrs(e);
    if (Object.keys(e).length) return;

    setState("sending");
    try {
      if (IB_ENDPOINT) {
        await fetch(IB_ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          body: new URLSearchParams({ ...form, source: "sub-ib-page" }),
        });
      }
      setState("done");
    } catch {
      setState("idle");
      setErrs({
        form: "Something went wrong. Please try again or message us on WhatsApp.",
      });
    }
  };

  if (state === "done") {
    return (
      <div className="ib-form done">
        <span className="ib-done-i">
          <Ico d={I.check} size={28} sw={2.4} />
        </span>
        <h3>Enquiry received</h3>
        <p>
          Thanks — we'll review your details and come back to you within two
          working days to talk through eligibility and next steps.
        </p>
        <a
          className="ib-btn wa full"
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Message us on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div className="ib-form">
      <div className="ib-form-head">
        <h3>Become a Sub-IB Partner</h3>
        <p>
          Fill this in and our team will contact you to discuss eligibility.
        </p>
      </div>

      <label className="ib-f">
        <span>
          Full name <i>*</i>
        </span>
        <span className={"ib-in" + (errs.name ? " bad" : "")}>
          <Ico d={I.user} size={16} />
          <input
            type="text"
            value={form.name}
            placeholder="Your full name"
            onChange={(e) => set("name", e.target.value)}
          />
        </span>
        {errs.name && (
          <em>
            <Ico d={I.alert} size={12} sw={2} />
            {errs.name}
          </em>
        )}
      </label>

      <label className="ib-f">
        <span>
          Email address <i>*</i>
        </span>
        <span className={"ib-in" + (errs.email ? " bad" : "")}>
          <Ico d={I.form} size={16} />
          <input
            type="email"
            value={form.email}
            placeholder="name@email.com"
            onChange={(e) => set("email", e.target.value)}
          />
        </span>
        {errs.email && (
          <em>
            <Ico d={I.alert} size={12} sw={2} />
            {errs.email}
          </em>
        )}
      </label>

      <label className="ib-f">
        <span>
          Phone / WhatsApp <i>*</i>
        </span>
        <span className={"ib-in" + (errs.phone ? " bad" : "")}>
          <Ico d={I.phone} size={16} />
          <input
            type="tel"
            value={form.phone}
            placeholder="+91 00000 00000"
            onChange={(e) => set("phone", e.target.value)}
          />
        </span>
        {errs.phone && (
          <em>
            <Ico d={I.alert} size={12} sw={2} />
            {errs.phone}
          </em>
        )}
      </label>

      <label className="ib-f">
        <span>Which best describes you?</span>
        <span className="ib-in sel">
          <Ico d={I.briefcase} size={16} />
          <select
            value={form.profile}
            onChange={(e) => set("profile", e.target.value)}
          >
            {PROFILE.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <Ico d={I.chev} size={15} />
        </span>
      </label>

      <div className="ib-f-row">
        <label className="ib-f">
          <span>Country</span>
          <span className="ib-in sel">
            <Ico d={I.globe} size={16} />
            <select
              value={form.country}
              onChange={(e) => set("country", e.target.value)}
            >
              {COUNTRIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <Ico d={I.chev} size={15} />
          </span>
        </label>

        <label className="ib-f">
          <span>Community size</span>
          <span className="ib-in sel">
            <Ico d={I.users} size={16} />
            <select
              value={form.audience}
              onChange={(e) => set("audience", e.target.value)}
            >
              {AUDIENCE.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <Ico d={I.chev} size={15} />
          </span>
        </label>
      </div>

      <label className="ib-f">
        <span>Tell us about your community</span>
        <textarea
          rows="3"
          value={form.message}
          placeholder="Where does your audience come from, and have you partnered with a broker before?"
          onChange={(e) => set("message", e.target.value)}
        />
      </label>

      {errs.form && (
        <p className="ib-err-block">
          <Ico d={I.alert} size={13} sw={2} />
          {errs.form}
        </p>
      )}

      <button
        type="button"
        className="ib-btn gold full"
        onClick={submit}
        disabled={state === "sending"}
      >
        {state === "sending" ? "Sending…" : "Submit enquiry"}
        <Ico d={I.arrow} size={15} />
      </button>

      <p className="ib-safe">
        <Ico d={I.lock} size={12} sw={2} />
        Your information is safe with us. All partnerships remain subject to
        eligibility and broker approval.
      </p>
    </div>
  );
}

export default function SubIB() {
  const root = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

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
      { threshold: 0.06, rootMargin: "0px 0px -50px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="ib" ref={root}>
      <style>{CSS}</style>

      {/* ═══════════ HERO ═══════════ */}
      <section
        className="ib-hero"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      >
        <span className="ib-hero-scrim" aria-hidden="true" />

        <div className="ib-wrap ib-hero-in">
          <div className="ib-hero-txt">
            <span className="ib-kick">
              <i aria-hidden="true" />
              Sub-IB Partnership
            </span>
            <h1>
              Grow Together.
              <br />
              <em>Succeed Together.</em>
            </h1>
            <p>
              Become a Sub-IB Partner with Nishkam Trading Academy and build a
              trading community with the support of an established education
              brand.
            </p>

            <div className="ib-quick">
              {QUICK.map((q) => (
                <div className="ib-q" key={q.t}>
                  <span className="ib-q-i">
                    <Ico d={q.icon} size={19} />
                  </span>
                  <span className="ib-q-t">
                    <b>{q.t}</b>
                    <small>{q.d}</small>
                  </span>
                </div>
              ))}
            </div>

            <div className="ib-acts">
              <a href="#ib-apply" className="ib-btn gold">
                Become a Sub-IB Partner <Ico d={I.arrow} size={15} />
              </a>
              <a href="#ib-who" className="ib-btn line">
                Who can partner <Ico d={I.down} size={15} />
              </a>
            </div>
          </div>
        </div>

        <div className="ib-stats">
          <div className="ib-wrap ib-stats-in">
            {STATS.map((s) => (
              <div className="ib-stat" key={s.l}>
                <b>{s.v}</b>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ WHY + FORM ═══════════ */}
      <section className="ib-why" id="ib-apply">
        <span className="ib-glow" aria-hidden="true" />
        <div className="ib-wrap ib-why-grid">
          <div className="ib-why-main">
            <header className="ib-head" data-rv>
              <span className="ib-sep">
                <i aria-hidden="true" />
                Why partner with us
                <i aria-hidden="true" />
              </span>
              <h2>
                A partnership built on <em>transparency</em>
              </h2>
              <p>
                Our model is intended for educators, community leaders, content
                creators, business owners and anyone who wants to introduce
                their network to trading education.
              </p>
            </header>

            <div className="ib-cards">
              {WHY.map((w, i) => (
                <article
                  className="ib-card"
                  key={w.t}
                  data-rv
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <span className="ib-card-i">
                    <Ico d={w.icon} size={21} />
                  </span>
                  <h3>{w.t}</h3>
                  <p>{w.d}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="ib-form-wrap" data-rv>
            <EnquiryForm />
          </aside>
        </div>
      </section>

      {/* ═══════════ HOW EARNING WORKS ═══════════ */}
      <section className="ib-earn">
        <div className="ib-wrap">
          <header className="ib-head center" data-rv>
            <span className="ib-sep">
              <i aria-hidden="true" />
              How earning works
              <i aria-hidden="true" />
            </span>
            <h2>
              Clear terms, <em>agreed up front</em>
            </h2>
            <p>
              We don't publish commission figures here, because rates depend on
              the broker's official terms, your region and the account types
              involved. What we can promise is that your structure is set out in
              writing before you start.
            </p>
          </header>

          <div className="ib-earn-grid">
            {EARN.map((e, i) => (
              <div
                className="ib-earn-c"
                key={e.t}
                data-rv
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <span className="ib-earn-i">
                  <Ico d={e.icon} size={20} />
                </span>
                <b>{e.t}</b>
                <p>{e.d}</p>
              </div>
            ))}
          </div>

          <div className="ib-note" data-rv>
            <span className="ib-note-i">
              <Ico d={I.alert} size={17} />
            </span>
            <p>
              Partnership benefits, commissions and account eligibility are
              subject to the respective broker's official terms, jurisdictional
              restrictions, regulatory requirements and approval processes.
              Earnings are never guaranteed.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════ WHO CAN PARTNER ═══════════ */}
      <section className="ib-who" id="ib-who">
        <span className="ib-glow r" aria-hidden="true" />
        <div className="ib-wrap">
          <header className="ib-head center" data-rv>
            <span className="ib-sep">
              <i aria-hidden="true" />
              Who can become a partner
              <i aria-hidden="true" />
            </span>
            <h2>
              Built for people who <em>already have a community</em>
            </h2>
            <p>
              You don't need to be a trader yourself. What matters is having an
              audience that would genuinely benefit from proper market
              education.
            </p>
          </header>

          <div className="ib-who-grid">
            {WHO.map((w, i) => (
              <div
                className="ib-who-c"
                key={w.t}
                data-rv
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <span className="ib-who-i">
                  <Ico d={w.icon} size={19} />
                </span>
                <b>{w.t}</b>
              </div>
            ))}
          </div>

          <p className="ib-who-note" data-rv>
            All partnerships remain subject to eligibility, applicable
            regulations, broker approval, and official terms and conditions.
          </p>
        </div>
      </section>

      {/* ═══════════ PROCESS ═══════════ */}
      <section className="ib-proc">
        <div className="ib-wrap">
          <header className="ib-head center" data-rv>
            <span className="ib-sep">
              <i aria-hidden="true" />
              Our partnership process
              <i aria-hidden="true" />
            </span>
            <h2>
              Five steps, <em>clearly explained</em>
            </h2>
          </header>

          <div className="ib-steps">
            <span className="ib-steps-rail" aria-hidden="true" />
            {STEPS.map((s, i) => (
              <div
                className="ib-step"
                key={s.n}
                data-rv
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <span className="ib-step-i">
                  <Ico d={s.icon} size={22} />
                  <b>{s.n}</b>
                </span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FOUNDER NOTE ═══════════ */}
      <section className="ib-quote-sec">
        <div className="ib-wrap">
          <figure className="ib-quote" data-rv>
            <span className="ib-quote-i">
              <Ico d={I.quote} size={20} />
            </span>
            <blockquote>
              My mission is not to create followers who depend permanently on
              tips. It is to develop informed and responsible learners who can
              understand the market and make independent decisions.
            </blockquote>
            <figcaption>
              <b>Rohit Jain</b>
              <span>Founder, Nishkam Trading Academy</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section className="ib-faq">
        <div className="ib-wrap ib-faq-grid">
          <div data-rv>
            <span className="ib-sep left">
              <i aria-hidden="true" />
              Before you apply
            </span>
            <h2>
              Questions partners <em>actually ask</em>
            </h2>
            <p className="ib-faq-lead">
              If yours isn't here, message us on WhatsApp and you'll get a
              straight answer — including the ones we can't promise.
            </p>
            <a
              className="ib-btn wa"
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask on WhatsApp <Ico d={I.arrow} size={15} />
            </a>
          </div>

          <div className="ib-faqs" data-rv style={{ transitionDelay: "80ms" }}>
            {FAQ.map((f, i) => (
              <div
                className={"ib-faq-i" + (openFaq === i ? " on" : "")}
                key={f.q}
              >
                <button
                  type="button"
                  className="ib-faq-q"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <Ico d={I.chev} size={17} />
                </button>
                <div className="ib-faq-a">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CLOSING CTA ═══════════ */}
      <section className="ib-cta">
        <div className="ib-wrap ib-cta-in" data-rv>
          <span className="ib-cta-i">
            <Ico d={I.trophy} size={26} />
          </span>
          <div className="ib-cta-t">
            <b>Your network. Our platform. One shared standard.</b>
            <small>
              Together, let's build a community that learns responsibly.
            </small>
          </div>
          <a href="#ib-apply" className="ib-btn gold">
            Partner with us today <Ico d={I.arrow} size={15} />
          </a>
        </div>

        <div className="ib-wrap">
          <aside className="ib-risk" data-rv>
            <span className="ib-risk-i">
              <Ico d={I.alert} size={18} />
            </span>
            <div>
              <strong>Important disclosure</strong>
              {/* TODO: have this reviewed by your compliance adviser before launch */}
              <p>
                Nishkam Trading Academy is an educational platform. Sub-IB
                partners introduce clients only and must not provide investment
                advice, guarantee returns, or manage client funds.
                Broker-related services, partnership benefits, commissions,
                offers and account eligibility are subject to the respective
                broker's official terms, jurisdictional restrictions, regulatory
                requirements and approval processes. Trading leveraged financial
                products carries a high level of risk and may not be suitable
                for every individual — participants may lose part or all of
                their invested capital, and past performance does not guarantee
                future results. Partner earnings depend entirely on eligible
                client activity and are never guaranteed. Check the rules that
                apply in your own jurisdiction before promoting any broker.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

const CSS = `
.ib{
  --gold:#E8A93C;--gold-dim:#C98F26;--gold-lit:#FFD98A;
  --void:#08080B;--void-2:#0E0E14;--card:#13121A;
  --paper:#EEEBE4;--mute:#8E8A82;--dim:#66635D;
  --wa:#25D366;--wa-2:#1DA851;
  --ld:rgba(255,255,255,.075);--lg:rgba(232,169,60,.26);
  --bad:#E06B6B;
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;
  --ez:cubic-bezier(.22,.7,.3,1);
  font-family:var(--fh);background:var(--void);color:var(--paper);
}
.ib *{font-family:inherit;box-sizing:border-box;}
.ib-wrap{max-width:1300px;margin:0 auto;padding:0 clamp(18px,3.4vw,48px);
  position:relative;z-index:2;}
.ib em{font-style:normal;color:var(--gold);}
.ib a{text-decoration:none;color:inherit;}
.ib :focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:8px;}

[data-rv]{opacity:0;transform:translateY(22px);
  transition:opacity .75s var(--ez),transform .75s var(--ez);}
[data-rv].in{opacity:1;transform:none;}

/* ── shared bits ── */
.ib-kick{display:inline-flex;align-items:center;gap:11px;margin-bottom:16px;
  font-size:10.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold);}
.ib-kick i{width:26px;height:1.5px;background:var(--gold);flex-shrink:0;}

.ib-sep{display:inline-flex;align-items:center;gap:12px;margin-bottom:14px;
  font-size:10px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;
  color:var(--gold);}
.ib-sep i{width:26px;height:1px;background:linear-gradient(90deg,transparent,var(--gold));}
.ib-sep i:last-child{background:linear-gradient(90deg,var(--gold),transparent);}
.ib-sep.left i:first-child{background:linear-gradient(90deg,var(--gold),transparent);}

.ib-head h2{margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.25rem);font-weight:800;
  line-height:1.16;letter-spacing:-.03em;color:#FFF;text-wrap:balance;}
.ib-head p{margin:0;font-size:14px;line-height:1.78;color:var(--mute);max-width:60ch;}
.ib-head.center{text-align:center;margin:0 auto clamp(30px,3.6vw,46px);max-width:680px;}
.ib-head.center p{margin-inline:auto;}

.ib-btn{position:relative;overflow:hidden;isolation:isolate;
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  padding:14px 28px;border-radius:9px;border:1.5px solid transparent;cursor:pointer;
  font-family:var(--fh);font-size:12.5px;font-weight:700;letter-spacing:.03em;
  white-space:nowrap;
  transition:transform .3s,box-shadow .3s,background .3s,color .3s,border-color .3s,filter .3s,opacity .2s;}
.ib-btn.full{width:100%;}
.ib-btn svg{transition:transform .3s;flex-shrink:0;}
.ib-btn:hover svg{transform:translateX(3px);}
.ib-btn.gold{background:linear-gradient(135deg,#FFD98A,#E8A93C 52%,#C08420);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.8),inset 0 1px 0 rgba(255,255,255,.45);}
.ib-btn.gold::before{content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.7) 50%,transparent 62%);
  transform:translateX(-130%);transition:transform .85s var(--ez);}
.ib-btn.gold:hover:not(:disabled){transform:translateY(-2px);
  box-shadow:0 16px 34px -12px rgba(232,169,60,.95);}
.ib-btn.gold:hover:not(:disabled)::before{transform:translateX(130%);}
.ib-btn:disabled{opacity:.6;cursor:default;}
.ib-btn.line{background:rgba(10,9,12,.5);border-color:rgba(232,169,60,.5);color:var(--gold-lit);
  backdrop-filter:blur(8px);}
.ib-btn.line:hover{background:rgba(232,169,60,.12);border-color:var(--gold);}
.ib-btn.line:hover svg{transform:translateY(3px);}
.ib-btn.wa{background:linear-gradient(135deg,var(--wa),var(--wa-2));color:#FFF;
  box-shadow:0 10px 24px -12px rgba(37,211,102,.85);}
.ib-btn.wa:hover{transform:translateY(-2px);filter:brightness(1.07);}

/* ══════════ HERO ══════════ */
.ib-hero{position:relative;overflow:hidden;
  background-color:#0A0A0D;background-size:cover;background-position:center right;}
.ib-hero-scrim{position:absolute;inset:0;z-index:1;pointer-events:none;
  background:
    linear-gradient(96deg,rgba(8,8,11,.97) 0%,rgba(8,8,11,.88) 34%,rgba(8,8,11,.45) 60%,rgba(8,8,11,.24) 100%),
    linear-gradient(180deg,rgba(8,8,11,.5),transparent 26%,rgba(8,8,11,.82));}
.ib-hero-in{display:grid;grid-template-columns:minmax(0,1fr) auto;
  gap:clamp(24px,3vw,44px);align-items:end;
  padding-block:clamp(48px,6.5vw,96px) clamp(30px,4vw,54px);}
.ib-hero-txt{max-width:600px;}

.ib-hero h1{margin:0 0 16px;font-size:clamp(2rem,4.8vw,3.5rem);font-weight:800;
  line-height:1.06;letter-spacing:-.035em;color:#FFF;
  text-shadow:0 2px 30px rgba(0,0,0,.9);}
.ib-hero-txt>p{margin:0 0 clamp(24px,3vw,32px);max-width:52ch;
  font-size:clamp(13.5px,1.05vw,15px);line-height:1.78;color:#B4B0A8;
  text-shadow:0 1px 18px rgba(0,0,0,.9);}

.ib-quick{display:flex;gap:clamp(16px,2.4vw,32px);flex-wrap:wrap;
  margin-bottom:clamp(24px,3vw,34px);}
.ib-q{display:flex;align-items:flex-start;gap:11px;max-width:230px;}
.ib-q-i{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;
  border-radius:11px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.24);color:var(--gold);}
.ib-q-t{display:flex;flex-direction:column;gap:3px;min-width:0;}
.ib-q-t b{font-size:12.5px;font-weight:700;color:#FFF;letter-spacing:-.01em;}
.ib-q-t small{font-size:11px;line-height:1.55;color:#94908A;}

.ib-acts{display:flex;gap:11px;flex-wrap:wrap;}

/* ── stat strip ── */
.ib-stats{position:relative;z-index:2;
  background:rgba(10,9,13,.82);border-top:1px solid var(--ld);
  backdrop-filter:blur(10px);}
.ib-stats-in{display:grid;grid-template-columns:repeat(4,1fr);}
.ib-stat{display:flex;flex-direction:column;gap:5px;
  padding:clamp(16px,1.8vw,22px) clamp(10px,1.4vw,20px);
  border-right:1px solid var(--ld);}
.ib-stat:last-child{border-right:none;}
.ib-stat b{font-size:clamp(18px,1.9vw,24px);font-weight:800;letter-spacing:-.025em;
  color:var(--gold);font-variant-numeric:tabular-nums;}
.ib-stat span{font-size:10.5px;font-weight:500;color:var(--dim);}

/* ══════════ WHY + FORM ══════════ */
.ib-why{position:relative;overflow:hidden;
  padding:clamp(44px,5.5vw,80px) 0 clamp(50px,6vw,88px);
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.ib-glow{position:absolute;left:-8%;top:6%;width:520px;height:520px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.11),transparent 66%);filter:blur(75px);}
.ib-glow.r{left:auto;right:-8%;top:10%;}
.ib-why-grid{display:grid;grid-template-columns:minmax(0,1fr) 372px;
  gap:clamp(20px,2.6vw,36px);align-items:start;}
.ib-why-main{min-width:0;}

.ib-cards{display:grid;grid-template-columns:repeat(3,1fr);
  gap:clamp(12px,1.4vw,16px);margin-top:clamp(24px,2.8vw,34px);}
.ib-card{padding:clamp(20px,2.2vw,26px);border-radius:14px;
  background:linear-gradient(158deg,rgba(21,20,26,.9),rgba(12,11,15,.94));
  border:1px solid var(--ld);
  transition:transform .36s var(--ez),border-color .36s,box-shadow .36s;}
.ib-card:hover{transform:translateY(-5px);border-color:rgba(232,169,60,.42);
  box-shadow:0 22px 46px -24px rgba(232,169,60,.45);}
.ib-card-i{display:grid;place-items:center;width:46px;height:46px;margin-bottom:16px;
  border-radius:13px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.2);color:var(--gold);
  transition:background .34s,color .34s,transform .34s;}
.ib-card:hover .ib-card-i{background:var(--gold);color:#1A1203;transform:rotate(-6deg) scale(1.05);}
.ib-card h3{margin:0 0 9px;font-size:14.5px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.ib-card p{margin:0;font-size:12.5px;line-height:1.72;color:var(--mute);}

/* ── form ── */
.ib-form-wrap{position:sticky;top:20px;}
.ib-form{padding:clamp(22px,2.4vw,30px);border-radius:18px;
  background:linear-gradient(158deg,#17161E,#0E0D13);
  border:1px solid var(--lg);
  box-shadow:0 36px 80px -44px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.05);}
.ib-form-head{margin-bottom:22px;}
.ib-form-head h3{margin:0 0 7px;font-size:17px;font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.ib-form-head p{margin:0;font-size:12px;line-height:1.65;color:var(--mute);}

.ib-f{display:block;margin-bottom:17px;}
.ib-f>span:first-child{display:block;margin-bottom:8px;
  font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
  color:rgba(238,235,228,.6);}
.ib-f>span:first-child i{font-style:normal;color:var(--gold);opacity:.85;}
.ib-f-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;}

.ib-in{position:relative;display:flex;align-items:center;gap:10px;
  min-height:47px;padding:0 14px;border-radius:10px;
  background:rgba(0,0,0,.45);border:1px solid var(--ld);
  transition:border-color .24s,box-shadow .24s,background .24s;}
.ib-in:hover{border-color:rgba(232,169,60,.32);}
.ib-in:focus-within{border-color:var(--gold);box-shadow:0 0 0 3px rgba(232,169,60,.1);}
.ib-in.bad{border-color:rgba(224,107,107,.55);}
.ib-in.bad:focus-within{border-color:var(--bad);box-shadow:0 0 0 3px rgba(224,107,107,.12);}
.ib-in>svg{flex-shrink:0;color:var(--gold-dim);transition:color .24s;}
.ib-in:focus-within>svg{color:var(--gold);}
.ib-in.bad>svg{color:var(--bad);}
.ib-in input,.ib-in select{flex:1;min-width:0;width:100%;padding:0;border:0;outline:none;
  background:none;color:var(--paper);font-family:var(--fh);font-size:13.5px;}
.ib-in input::placeholder{color:#4E4B47;}
.ib-in input:focus-visible,
.ib-in select:focus-visible{outline:none;box-shadow:none;}

.ib-in.sel{padding-right:34px;}
.ib-in.sel select{
  appearance:none;-webkit-appearance:none;-moz-appearance:none;
  cursor:pointer;padding-right:4px;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.ib-in.sel select option{background:#13121A;color:var(--paper);}
.ib-in.sel>svg:last-child{
  position:absolute;right:12px;top:50%;transform:translateY(-50%);
  pointer-events:none;color:var(--gold);flex-shrink:0;}

.ib-f textarea{width:100%;padding:13px 14px;border-radius:10px;resize:none;
  background:rgba(0,0,0,.45);border:1px solid var(--ld);outline:none;
  color:var(--paper);font-family:var(--fh);font-size:13.5px;line-height:1.65;
  transition:border-color .24s,box-shadow .24s;}
.ib-f textarea::placeholder{color:#4E4B47;}
.ib-f textarea:hover{border-color:rgba(232,169,60,.32);}
.ib-f textarea:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(232,169,60,.1);}
.ib-f textarea:focus-visible{outline:none;}
.ib-f em{display:flex;align-items:center;gap:6px;margin-top:7px;
  font-size:11px;font-style:normal;color:var(--bad);}
.ib-f em svg{flex-shrink:0;}
.ib-err-block{display:flex;align-items:center;gap:8px;margin:0 0 14px;
  padding:10px 12px;border-radius:9px;
  background:rgba(224,107,107,.08);border:1px solid rgba(224,107,107,.28);
  font-size:12px;line-height:1.5;color:var(--bad);}
.ib-err-block svg{flex-shrink:0;}

.ib-safe{display:flex;align-items:flex-start;justify-content:center;gap:7px;
  margin:14px 0 0;font-size:10.5px;line-height:1.55;color:var(--dim);text-align:center;}
.ib-safe svg{color:var(--gold-dim);flex-shrink:0;margin-top:2px;}

.ib-form.done{text-align:center;padding:clamp(30px,3.4vw,42px) clamp(22px,2.4vw,30px);}
.ib-done-i{display:grid;place-items:center;width:64px;height:64px;margin:0 auto 18px;
  border-radius:50%;color:#4CC98A;
  background:rgba(76,201,138,.1);border:1.5px solid rgba(76,201,138,.35);
  animation:ibPop .5s var(--ez);}
@keyframes ibPop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}}
.ib-form.done h3{margin:0 0 10px;font-size:17px;font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.ib-form.done p{margin:0 0 22px;font-size:12.5px;line-height:1.75;color:var(--mute);}

/* ══════════ HOW EARNING WORKS ══════════ */
.ib-earn{position:relative;padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.ib-earn-grid{display:grid;grid-template-columns:repeat(3,1fr);
  gap:clamp(12px,1.4vw,18px);}
.ib-earn-c{padding:clamp(20px,2.2vw,26px);border-radius:14px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);
  transition:border-color .34s,background .34s;}
.ib-earn-c:hover{border-color:rgba(232,169,60,.4);background:rgba(232,169,60,.05);}
.ib-earn-i{display:grid;place-items:center;width:42px;height:42px;margin-bottom:14px;
  border-radius:12px;background:rgba(232,169,60,.12);color:var(--gold);}
.ib-earn-c b{display:block;margin-bottom:8px;font-size:14px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.ib-earn-c p{margin:0;font-size:12.5px;line-height:1.72;color:var(--mute);}

.ib-note{display:flex;gap:13px;align-items:flex-start;
  max-width:820px;margin:clamp(20px,2.4vw,30px) auto 0;
  padding:clamp(16px,1.8vw,20px);border-radius:13px;
  background:rgba(232,169,60,.05);border:1px solid var(--lg);}
.ib-note-i{display:grid;place-items:center;width:32px;height:32px;flex-shrink:0;
  border-radius:9px;background:rgba(232,169,60,.14);color:var(--gold);}
.ib-note p{margin:0;font-size:11.5px;line-height:1.8;color:var(--dim);}

/* ══════════ WHO CAN PARTNER ══════════ */
.ib-who{position:relative;overflow:hidden;padding:clamp(48px,6vw,88px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.ib-who-grid{display:grid;grid-template-columns:repeat(4,1fr);
  gap:clamp(11px,1.3vw,16px);}
.ib-who-c{display:flex;align-items:center;gap:13px;
  padding:clamp(15px,1.7vw,19px);border-radius:13px;
  background:linear-gradient(158deg,rgba(21,20,26,.9),rgba(12,11,15,.94));
  border:1px solid var(--ld);
  transition:border-color .32s,background .32s,transform .32s var(--ez);}
.ib-who-c:hover{border-color:rgba(232,169,60,.45);background:rgba(232,169,60,.05);
  transform:translateY(-4px);}
.ib-who-i{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;
  border-radius:11px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.2);color:var(--gold);
  transition:background .32s,color .32s;}
.ib-who-c:hover .ib-who-i{background:var(--gold);color:#1A1203;}
.ib-who-c b{font-size:12.5px;font-weight:700;line-height:1.4;
  letter-spacing:-.01em;color:#FFF;}
.ib-who-note{max-width:640px;margin:clamp(22px,2.6vw,32px) auto 0;text-align:center;
  font-size:11.5px;line-height:1.75;color:var(--dim);}

/* ══════════ PROCESS ══════════ */
.ib-proc{position:relative;padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.ib-steps{position:relative;display:grid;grid-template-columns:repeat(5,1fr);
  gap:clamp(10px,1.2vw,18px);}
.ib-steps-rail{position:absolute;top:31px;left:10%;right:10%;height:1px;
  background:linear-gradient(90deg,transparent,rgba(232,169,60,.4) 12%,rgba(232,169,60,.4) 88%,transparent);}
.ib-step{position:relative;z-index:2;text-align:center;padding:0 6px;}
.ib-step-i{position:relative;display:grid;place-items:center;
  width:62px;height:62px;margin:0 auto 16px;border-radius:50%;
  background:radial-gradient(circle at 50% 28%,#191510,#0A090B);
  border:1.5px solid rgba(232,169,60,.6);color:var(--gold);
  box-shadow:0 0 0 6px rgba(14,14,20,.94),0 0 26px -6px rgba(232,169,60,.6);
  transition:transform .34s var(--ez),border-color .34s;}
.ib-step:hover .ib-step-i{transform:translateY(-4px);border-color:var(--gold);}
.ib-step-i b{position:absolute;right:-4px;bottom:-4px;
  display:grid;place-items:center;width:24px;height:24px;border-radius:50%;
  background:var(--gold);color:#1A1203;font-size:11px;font-weight:800;
  box-shadow:0 4px 12px -3px rgba(232,169,60,.9);}
.ib-step h3{margin:0 0 8px;font-size:14px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.ib-step p{margin:0;font-size:11.5px;line-height:1.68;color:var(--mute);}

/* ══════════ FOUNDER QUOTE ══════════ */
.ib-quote-sec{position:relative;padding:clamp(40px,5vw,72px) 0;
  background:linear-gradient(180deg,#0B0A0E,#08080B);}
.ib-quote{position:relative;max-width:780px;margin:0 auto;
  padding:clamp(28px,3.2vw,40px);border-radius:18px;text-align:center;
  background:linear-gradient(120deg,rgba(36,29,15,.6),rgba(13,12,16,.88));
  border:1px solid var(--lg);}
.ib-quote-i{position:absolute;top:-17px;left:50%;transform:translateX(-50%);
  display:grid;place-items:center;width:36px;height:36px;border-radius:50%;
  background:#0A090D;border:1px solid rgba(232,169,60,.42);color:var(--gold);}
.ib-quote blockquote{margin:0 0 18px;font-size:clamp(14px,1.35vw,17px);
  font-style:italic;line-height:1.78;color:#DCD7CE;text-wrap:balance;}
.ib-quote figcaption{display:flex;flex-direction:column;gap:4px;}
.ib-quote figcaption b{font-size:13px;font-weight:800;letter-spacing:-.01em;color:#FFF;}
.ib-quote figcaption span{font-size:10px;font-weight:700;letter-spacing:.2em;
  text-transform:uppercase;color:var(--gold-dim);}

/* ══════════ FAQ ══════════ */
.ib-faq{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.ib-faq-grid{display:grid;grid-template-columns:.9fr 1.1fr;
  gap:clamp(28px,4vw,64px);align-items:start;}
.ib-faq-grid h2{margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.2rem);font-weight:800;
  line-height:1.16;letter-spacing:-.03em;color:#FFF;}
.ib-faq-lead{margin:0 0 24px;font-size:13.5px;line-height:1.76;color:var(--mute);
  max-width:38ch;}

.ib-faqs{border-top:1px solid var(--ld);}
.ib-faq-i{border-bottom:1px solid var(--ld);}
.ib-faq-q{display:flex;align-items:center;justify-content:space-between;gap:16px;
  width:100%;padding:17px 2px;background:none;border:0;cursor:pointer;text-align:left;
  font-family:var(--fh);font-size:13.5px;font-weight:700;letter-spacing:-.01em;
  color:var(--paper);transition:color .28s;}
.ib-faq-q:hover,.ib-faq-i.on .ib-faq-q{color:var(--gold);}
.ib-faq-q svg{flex-shrink:0;color:var(--gold-dim);transition:transform .38s var(--ez);}
.ib-faq-i.on .ib-faq-q svg{transform:rotate(180deg);}
.ib-faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .42s var(--ez);}
.ib-faq-i.on .ib-faq-a{grid-template-rows:1fr;}
.ib-faq-a>div{overflow:hidden;}
.ib-faq-a p{margin:0;padding:0 30px 18px 2px;
  font-size:13px;line-height:1.8;color:var(--mute);}

/* ══════════ CLOSING CTA ══════════ */
.ib-cta{position:relative;overflow:hidden;
  padding:clamp(44px,5vw,72px) 0 clamp(50px,6vw,88px);
  background:radial-gradient(820px 380px at 50% 0%,rgba(232,169,60,.14),transparent 66%),var(--void);}
.ib-cta-in{display:flex;align-items:center;gap:clamp(16px,2.2vw,28px);
  flex-wrap:wrap;padding:clamp(22px,2.6vw,32px);border-radius:18px;
  background:linear-gradient(120deg,rgba(36,29,15,.72),rgba(13,12,16,.9));
  border:1px solid var(--lg);}
.ib-cta-i{display:grid;place-items:center;width:56px;height:56px;flex-shrink:0;
  border-radius:15px;background:rgba(232,169,60,.14);
  border:1px solid rgba(232,169,60,.26);color:var(--gold);}
.ib-cta-t{flex:1;min-width:220px;display:flex;flex-direction:column;gap:6px;}
.ib-cta-t b{font-size:clamp(15px,1.5vw,19px);font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.ib-cta-t small{font-size:12.5px;line-height:1.68;color:var(--mute);}

.ib-risk{display:flex;gap:14px;margin-top:clamp(22px,2.6vw,32px);
  padding:clamp(18px,2.2vw,26px);border-radius:14px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);}
.ib-risk-i{display:grid;place-items:center;width:36px;height:36px;flex-shrink:0;
  border-radius:11px;background:var(--gold);color:#1A1203;}
.ib-risk strong{display:block;margin-bottom:8px;font-size:11px;font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--gold-lit);}
.ib-risk p{margin:0;font-size:11.5px;line-height:1.9;color:var(--dim);}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:1180px){
  .ib-why-grid{grid-template-columns:1fr;}
  .ib-form-wrap{position:static;max-width:520px;}
  .ib-cards{grid-template-columns:repeat(2,1fr);}
  .ib-hero-in{grid-template-columns:1fr;align-items:start;}
  .ib-who-grid{grid-template-columns:repeat(3,1fr);}
}
@media (max-width:980px){
  .ib-steps{grid-template-columns:repeat(3,1fr);gap:26px 12px;}
  .ib-steps-rail{display:none;}
  .ib-earn-grid{grid-template-columns:1fr;}
  .ib-who-grid{grid-template-columns:repeat(2,1fr);}
  .ib-faq-grid{grid-template-columns:1fr;gap:30px;}
  .ib-stats-in{grid-template-columns:repeat(2,1fr);}
  .ib-stat:nth-child(2n){border-right:none;}
  .ib-stat:nth-child(-n+2){border-bottom:1px solid var(--ld);}
}
@media (max-width:680px){
  .ib-hero{background-position:center;}
  .ib-cards,.ib-who-grid{grid-template-columns:1fr;}
  .ib-steps{grid-template-columns:1fr;gap:20px;}
  .ib-step{display:flex;align-items:flex-start;gap:16px;text-align:left;}
  .ib-step-i{margin:0;flex-shrink:0;width:52px;height:52px;}
  .ib-quick{flex-direction:column;gap:14px;}
  .ib-q{max-width:none;}
  .ib-acts{flex-direction:column;}
  .ib-acts .ib-btn{width:100%;}
  .ib-f-row{grid-template-columns:1fr;gap:0;}
  .ib-note{flex-direction:column;}
  .ib-quote{text-align:left;padding:26px 20px;}
  .ib-quote-i{left:24px;transform:none;}
  .ib-cta-in{flex-direction:column;align-items:flex-start;}
  .ib-cta-in .ib-btn{width:100%;}
  .ib-risk{flex-direction:column;}
}
@media (prefers-reduced-motion:reduce){
  [data-rv]{opacity:1;transform:none;}
  .ib *{transition-duration:.01ms !important;animation:none !important;}
}
`;
