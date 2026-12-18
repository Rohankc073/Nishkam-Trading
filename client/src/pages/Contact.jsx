import { useState } from "react";
import { Link } from "react-router-dom";

/* ── paste your Apps Script deployment URL here ── */
const CONTACT_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || "";

/* TODO: real number — digits only, country code first */
const WHATSAPP = "+919660082686";
const WA_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent("Hi, I'd like to know more about Nishkam Trading Academy.")}`;

const I = {
  arrow: "M5 12h13M12 5l7 7-7 7",
  mail: "M3 5h18v14H3zM3 7l9 6.5L21 7",
  phone:
    "M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L17 13l4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3.5 5.2 2 2 0 0 1 5.5 3z",
  pin: "M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9",
  check: "M20 6L9 17l-5-5",
  chev: "M6 9l6 6 6-6",
  alert:
    "M12 9.2v4.4M12 17.2h.01M10.3 3.9L2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  send: "M21.5 2.5L11 13M21.5 2.5l-6.8 19-3.7-8.5L2.5 9.3z",
  ext: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3",
  spark: "M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z",
};

const WA_PATH =
  "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.58-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z";

/* Official brand marks. TODO: real profile URLs. */
const SOCIAL = [
  {
    label: "Instagram",
    cls: "ig",
    url: "https://www.instagram.com/nishkam.fx?stkn=cWI0NnVjZmpzZmp2&utm_source=qr",
    d: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.12 1.38C1.36 2.67.95 3.34.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.8.72 1.47 1.38 2.13.66.66 1.33 1.07 2.12 1.38.77.3 1.64.5 2.92.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.8-.31 1.47-.72 2.13-1.38.66-.66 1.07-1.33 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.31-.8-.72-1.47-1.38-2.13-.66-.66-1.33-1.07-2.13-1.38-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z",
  },
  {
    label: "YouTube",
    cls: "yt",
    url: "https://youtube.com/@nishkamtraderrohitjain?si=QhghxuUpWRUcofux",
    d: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.87.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z",
  },
  {
    label: "Telegram",
    cls: "tg",
    url: "https://t.me/Nishkamequityfx",
    d: "M11.94 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.06 0zm4.97 7.22c.1 0 .32.02.46.14a.5.5 0 0 1 .17.33c.02.09.04.3.02.47-.18 1.9-.96 6.5-1.36 8.63-.17.9-.5 1.2-.82 1.23-.7.06-1.23-.46-1.9-.9-1.06-.7-1.66-1.13-2.68-1.8-1.19-.78-.42-1.21.26-1.91.17-.19 3.24-2.98 3.3-3.23.01-.03.02-.15-.05-.21s-.18-.04-.25-.03c-.1.03-1.8 1.14-5.06 3.35-.48.33-.91.49-1.3.48-.43 0-1.25-.24-1.87-.44-.75-.25-1.35-.38-1.3-.79.03-.22.33-.44.9-.66 3.5-1.53 5.83-2.53 7-3.02 3.33-1.38 4.02-1.62 4.48-1.63z",
  },
  {
    label: "Facebook",
    cls: "fb",
    url: "https://www.facebook.com/share/1DafgjS3kt/?mibextid=wwXIfr",
    d: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07z",
  },
];

/* TODO: real addresses, numbers and map links */
const LOCATIONS = [
  {
    id: "uae",
    flag: "🇦🇪",
    country: "United Arab Emirates",
    city: "Dubai",
    tag: "Head office",
    lines: ["Business Bay Tower", "Marasi Drive, Business Bay", "Dubai, UAE"],
    email: "dubai@nishkamacademy.com",
    hours: "Sun – Thu · 9:00 – 18:00 GST",

    map: "https://maps.app.goo.gl/jyzpKDRAdmwJcyoc7",

    embed:
      "https://www.google.com/maps?q=25.1856887,55.2742299&z=17&output=embed",
  },
  {
    id: "in",
    flag: "🇮🇳",
    country: "India",
    city: "Bangalore",
    tag: "Training centre",
    lines: [
      "Regus-Bangalore World",
      "DR Rajkumar Rd",
      "Malleshwaram",
      "Bangalore, India",
    ],
    email: "nishkamtraderrohit@gmail.com",
    hours: "Mon – Sat · 10:00 – 19:00 IST",

    map: "https://maps.app.goo.gl/Hh1rr7CktitEUwwM6",

    embed:
      "https://www.google.com/maps?q=13.0110063,77.5551129&z=17&output=embed",
  },
  {
    id: "uk",
    flag: "🇬🇧",
    country: "United Kingdom",
    city: "London",
    tag: "Partner desk",
    lines: [
      "167-169 Great Portland Street, 5th Floor",
      "London, W1W 5PF",
      "United Kingdom",
    ],
    // phone: "+44 00 0000 0000",
    // tel: "+440000000000",
    email: "nishkamtraderrohit@gmail.com",
    hours: "Mon – Fri · 9:00 – 17:30 GMT",
    map: "https://www.google.com/maps/search/?api=1&query=167-169+Great+Portland+Street+London+W1W+5PF+United+Kingdom",
    embed:
      "https://www.google.com/maps?q=167-169%20Great%20Portland%20Street%20London%20W1W%205PF%20United%20Kingdom&z=17&output=embed",
  },
];

const TOPICS = [
  "Course enquiry",
  "Free session",
  "Sub IB partnership",
  "Algo access",
  "Something else",
];

// TODO: real content
const FAQ = [
  {
    q: "How quickly will I hear back?",
    a: "Within one working day for email, usually within the hour on WhatsApp during office hours.",
  },
  {
    q: "Can I visit an office?",
    a: "Yes — please book ahead so someone is free to sit with you. Use the form and pick the nearest location.",
  },
  {
    q: "Do you take calls outside these hours?",
    a: "Leave a message with your timezone and we'll schedule a call that works for both sides.",
  },
];

const Ico = ({ d, size = 22, fill = "none", sw = 1.7 }) => (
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

export default function Contact() {
  const [loc, setLoc] = useState(0);
  const [openFaq, setOpenFaq] = useState(-1);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    topic: TOPICS[0],
    location: LOCATIONS[0].country,
    message: "",
  });
  const [state, setState] = useState("idle");
  const [errs, setErrs] = useState({});

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrs((e) => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      e.email = "Enter a valid email address";
    if (form.phone.replace(/\D/g, "").length < 7)
      e.phone = "Enter a valid phone number";
    if (form.message.trim().length < 10)
      e.message = "Tell us a little more (10+ characters)";
    setErrs(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    setState("sending");
    try {
      if (CONTACT_ENDPOINT) {
        await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          body: new URLSearchParams({ ...form, source: "contact-page" }),
        });
      }
      setState("done");
    } catch {
      setState("idle");
      setErrs({
        form: "Something went wrong. Please try again or email us directly.",
      });
    }
  };

  const reset = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      topic: TOPICS[0],
      location: LOCATIONS[0].country,
      message: "",
    });
    setState("idle");
  };

  const L = LOCATIONS[loc];

  return (
    <div className="ct">
      <style>{CSS}</style>

      {/* ═══════════ HEADER ═══════════ */}
      <section className="ct-hero">
        <span className="ct-glow" aria-hidden="true" />
        <div className="ct-wrap">
          <span className="ct-kick">
            <Ico d={I.spark} size={13} />
            Get in touch
          </span>
          <h1>
            Let's talk about <em>where you are</em>
            <br />
            and where you want to be
          </h1>
          <p>
            Whether you're starting from zero or already trading, tell us what
            you need. A real person reads every message.
          </p>

          <div className="ct-quick">
            <a
              className="ct-q wa"
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="ct-q-i">
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d={WA_PATH} />
                </svg>
              </span>
              <span className="ct-q-t">
                <b>WhatsApp</b>
                <small>Fastest reply · usually minutes</small>
              </span>
              <Ico d={I.arrow} size={16} />
            </a>

            <a className="ct-q" href="mailto:info@nishkamacademy.com">
              <span className="ct-q-i">
                <Ico d={I.mail} size={19} />
              </span>
              <span className="ct-q-t">
                <b>nishkamtraderrohit@gmail.com</b>
                <small>We answer within one working day</small>
              </span>
              <Ico d={I.arrow} size={16} />
            </a>

            <a className="ct-q" href="tel:+919660082686">
              <span className="ct-q-i">
                <Ico d={I.phone} size={19} />
              </span>
              <span className="ct-q-t">
                <b>+91 96600 82686</b>
                <small>Call us · Mon–Sat, 10am–7pm IST</small>
              </span>
              <Ico d={I.arrow} size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════ FORM + SIDEBAR ═══════════ */}
      <section className="ct-main">
        <div className="ct-wrap ct-grid">
          <div className="ct-form-card">
            <span className="ct-fc-glow" aria-hidden="true" />

            {state === "done" ? (
              <div className="ct-done">
                <span className="ct-done-i">
                  <Ico d={I.check} size={30} sw={2.4} />
                </span>
                <h3>Message sent</h3>
                <p>
                  Thanks for reaching out. Someone from the team will reply
                  within one working day — check your spam folder if you don't
                  see us.
                </p>
                <div className="ct-done-acts">
                  <a
                    className="ct-btn wa"
                    href={WA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Message us on WhatsApp
                  </a>
                  <button
                    type="button"
                    className="ct-btn ghost"
                    onClick={reset}
                  >
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <>
                <header className="ct-fc-head">
                  <h2>Send us a message</h2>
                  <p>
                    Fill this in and we'll come back to you with a real answer,
                    not a template.
                  </p>
                </header>

                <div className="ct-field-row">
                  <label className="ct-field">
                    <span>
                      Full name <i>*</i>
                    </span>
                    <input
                      type="text"
                      value={form.name}
                      placeholder="Rohit Jain"
                      onChange={(e) => set("name", e.target.value)}
                      className={errs.name ? "bad" : ""}
                    />
                    {errs.name && <em className="ct-err">{errs.name}</em>}
                  </label>

                  <label className="ct-field">
                    <span>
                      Email <i>*</i>
                    </span>
                    <input
                      type="email"
                      value={form.email}
                      placeholder="name@email.com"
                      onChange={(e) => set("email", e.target.value)}
                      className={errs.email ? "bad" : ""}
                    />
                    {errs.email && <em className="ct-err">{errs.email}</em>}
                  </label>
                </div>

                <div className="ct-field-row">
                  <label className="ct-field">
                    <span>
                      Phone / WhatsApp <i>*</i>
                    </span>
                    <input
                      type="tel"
                      value={form.phone}
                      placeholder="+91 00000 00000"
                      onChange={(e) => set("phone", e.target.value)}
                      className={errs.phone ? "bad" : ""}
                    />
                    {errs.phone && <em className="ct-err">{errs.phone}</em>}
                  </label>

                  <label className="ct-field">
                    <span>Nearest office</span>
                    <div className="ct-select">
                      <select
                        value={form.location}
                        onChange={(e) => set("location", e.target.value)}
                      >
                        {LOCATIONS.map((x) => (
                          <option key={x.id} value={x.country}>
                            {x.country} · {x.city}
                          </option>
                        ))}
                      </select>
                      <Ico d={I.chev} size={16} />
                    </div>
                  </label>
                </div>

                <div className="ct-field">
                  <span>What's this about?</span>
                  <div className="ct-chips">
                    {TOPICS.map((t) => (
                      <button
                        type="button"
                        key={t}
                        className={"ct-chip" + (form.topic === t ? " on" : "")}
                        onClick={() => set("topic", t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="ct-field">
                  <span>
                    Message <i>*</i>
                  </span>
                  <textarea
                    rows="5"
                    value={form.message}
                    placeholder="Tell us where you're at with trading and what you're hoping to get from the programme."
                    onChange={(e) => set("message", e.target.value)}
                    className={errs.message ? "bad" : ""}
                  />
                  {errs.message && <em className="ct-err">{errs.message}</em>}
                </label>

                {errs.form && <p className="ct-err block">{errs.form}</p>}

                <div className="ct-submit">
                  <button
                    type="button"
                    className="ct-btn gold"
                    onClick={submit}
                    disabled={state === "sending"}
                  >
                    {state === "sending" ? "Sending…" : "Send message"}
                    <Ico d={I.send} size={15} sw={2} />
                  </button>
                  <p className="ct-fine">
                    We never share your details. No newsletter unless you ask
                    for one.
                  </p>
                </div>
              </>
            )}
          </div>

          <aside className="ct-side">
            <div className="ct-panel">
              <h3>
                <Ico d={I.clock} size={16} />
                Office hours
              </h3>
              <ul className="ct-hours">
                {LOCATIONS.map((x) => (
                  <li key={x.id}>
                    <span className="ct-h-c">
                      {x.flag} {x.city}
                    </span>
                    <span className="ct-h-t">{x.hours}</span>
                  </li>
                ))}
              </ul>
              <p className="ct-note">
                Outside these hours, leave a message with your timezone and
                we'll schedule a call.
              </p>
            </div>

            <div className="ct-panel">
              <h3>Follow the desk</h3>
              <p className="ct-note top">
                Daily market notes, setups and session announcements.
              </p>
              <div className="ct-soc">
                {SOCIAL.map((s) => (
                  <a
                    key={s.label}
                    className={"ct-soc-i " + s.cls}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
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

            <div className="ct-panel accent">
              <h3>Not sure where to start?</h3>
              <p className="ct-note top">
                The free session covers the whole framework end to end. No card,
                no commitment.
              </p>
              <Link to="/free-trading" className="ct-btn gold full">
                Book a free seat <Ico d={I.arrow} size={15} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* ═══════════ LOCATIONS ═══════════ */}
      <section className="ct-loc">
        <div className="ct-wrap">
          <header className="ct-loc-head">
            <span className="ct-kick sm">
              <Ico d={I.pin} size={13} />
              Our offices
            </span>
            <h2>
              Three countries, <em>one system</em>
            </h2>
            <p>
              The same programme, taught the same way, wherever you join from.
            </p>
          </header>

          <div className="ct-loc-grid">
            <div className="ct-loc-list">
              {LOCATIONS.map((x, i) => (
                <button
                  type="button"
                  key={x.id}
                  className={"ct-loc-card" + (i === loc ? " on" : "")}
                  onClick={() => setLoc(i)}
                >
                  <span className="ct-loc-top">
                    <span className="ct-flag">{x.flag}</span>
                    <span className="ct-loc-name">
                      <b>{x.city}</b>
                      <small>{x.country}</small>
                    </span>
                    <span className="ct-loc-tag">{x.tag}</span>
                  </span>

                  <span className="ct-loc-body">
                    <span className="ct-loc-line">
                      <Ico d={I.pin} size={14} />
                      {x.lines.join(", ")}
                    </span>
                    {/* <span className="ct-loc-line">
                      <Ico d={I.phone} size={14} />
                      {x.phone}
                    </span> */}
                    <span className="ct-loc-line">
                      <Ico d={I.mail} size={14} />
                      {x.email}
                    </span>
                    <span className="ct-loc-line">
                      <Ico d={I.clock} size={14} />
                      {x.hours}
                    </span>
                  </span>
                </button>
              ))}
            </div>

            <div className="ct-map">
              {/* TODO: swap the embed URLs once real addresses are confirmed */}
              <iframe
                key={L.id}
                src={L.embed}
                title={`${L.city} office map`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <span className="ct-map-scrim" aria-hidden="true" />
              <a
                className="ct-map-btn"
                href={L.map}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Maps <Ico d={I.ext} size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FAQ + DISCLOSURE ═══════════ */}
      <section className="ct-tail">
        <div className="ct-wrap ct-tail-grid">
          <div>
            <h3 className="ct-tail-h">Before you write in</h3>
            <div className="ct-faqs">
              {FAQ.map((f, i) => (
                <div
                  className={"ct-faq" + (openFaq === i ? " on" : "")}
                  key={f.q}
                >
                  <button
                    type="button"
                    className="ct-faq-q"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    <span>{f.q}</span>
                    <Ico d={I.chev} size={16} />
                  </button>
                  <div className="ct-faq-a">
                    <div>
                      <p>{f.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="ct-risk">
            <span className="ct-risk-i">
              <Ico d={I.alert} size={18} />
            </span>
            <div>
              <strong>Risk disclosure</strong>
              {/* TODO: have this reviewed by your compliance adviser */}
              <p>
                Trading foreign exchange, CFDs and other leveraged instruments
                carries a high level of risk and can result in the loss of more
                than your initial deposit. Nishkam Trading Academy provides
                education only — nothing here is financial advice or an offer to
                buy or sell any instrument.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

const CSS = `
.ct{
  --gold:#E8A93C;--gold-dim:#C98F26;--gold-lit:#FFD98A;
  --void:#08080B;--void-2:#0E0E14;--card:#13131B;
  --paper:#EEEBE4;--mute:#8E8A82;--dim:#66635D;
  --wa:#25D366;--wa-2:#1DA851;
  --ld:rgba(255,255,255,.075);--lg:rgba(232,169,60,.26);
  --bad:#E06B6B;--ok:#4CC98A;
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;
  --ez:cubic-bezier(.22,.7,.3,1);
  font-family:var(--fh);background:var(--void);color:var(--paper);
}
.ct *{font-family:inherit;box-sizing:border-box;}
.ct-wrap{max-width:1280px;margin:0 auto;padding:0 clamp(20px,4.5vw,56px);
  position:relative;z-index:2;}
.ct em{font-style:normal;color:var(--gold);}
.ct :focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:8px;}

.ct-kick{display:inline-flex;align-items:center;gap:8px;
  padding:7px 17px;border-radius:100px;
  background:rgba(232,169,60,.11);border:1px solid var(--lg);
  font-size:10px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;
  color:var(--gold);margin-bottom:18px;}
.ct-kick.sm{margin-bottom:14px;}

/* ══ HERO ══ */
.ct-hero{position:relative;overflow:hidden;
  padding:clamp(52px,7vw,96px) 0 clamp(40px,4.5vw,64px);
  background:
    radial-gradient(900px 480px at 22% -10%,rgba(232,169,60,.12),transparent 64%),
    linear-gradient(170deg,#12121A,#08080B 66%);
  border-bottom:1px solid var(--ld);}
.ct-hero::before{content:'';position:absolute;inset:0;pointer-events:none;opacity:.5;
  background-image:
    linear-gradient(rgba(232,169,60,.04) 1px,transparent 1px),
    linear-gradient(90deg,rgba(232,169,60,.04) 1px,transparent 1px);
  background-size:74px 74px;
  -webkit-mask-image:radial-gradient(ellipse 70% 80% at 30% 20%,#000,transparent);
          mask-image:radial-gradient(ellipse 70% 80% at 30% 20%,#000,transparent);}
.ct-glow{position:absolute;top:-24%;right:-8%;width:600px;height:600px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.15),transparent 66%);filter:blur(70px);}

.ct-hero h1{margin:0 0 16px;font-size:clamp(1.85rem,4.2vw,3.1rem);font-weight:800;
  line-height:1.14;letter-spacing:-.03em;color:#FFF;text-wrap:balance;}
.ct-hero>.ct-wrap>p{margin:0;max-width:56ch;
  font-size:clamp(14px,1.1vw,15.5px);line-height:1.75;color:var(--mute);}

.ct-quick{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(10px,1.2vw,16px);
  margin-top:clamp(30px,3.6vw,46px);}
.ct-q{display:flex;align-items:center;gap:14px;
  padding:16px 18px;border-radius:16px;text-decoration:none;
  background:linear-gradient(158deg,rgba(24,22,28,.82),rgba(12,11,15,.9));
  border:1px solid var(--ld);
  transition:border-color .3s,transform .3s var(--ez),background .3s,box-shadow .3s;}
.ct-q:hover{transform:translateY(-4px);border-color:var(--lg);
  box-shadow:0 20px 40px -22px rgba(232,169,60,.5);}
.ct-q-i{display:grid;place-items:center;width:44px;height:44px;flex-shrink:0;
  border-radius:13px;background:rgba(232,169,60,.11);
  border:1px solid rgba(232,169,60,.2);color:var(--gold);
  transition:background .3s,color .3s;}
.ct-q:hover .ct-q-i{background:var(--gold);color:#1A1203;}
.ct-q-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;}
.ct-q-t b{font-size:13.5px;font-weight:700;color:#FFF;letter-spacing:-.01em;
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.ct-q-t small{font-size:11px;color:var(--dim);}
.ct-q>svg{flex-shrink:0;color:rgba(255,255,255,.22);transition:transform .3s,color .3s;}
.ct-q:hover>svg{transform:translateX(4px);color:var(--gold);}
.ct-q.wa .ct-q-i{background:rgba(37,211,102,.12);border-color:rgba(37,211,102,.28);color:var(--wa);}
.ct-q.wa:hover{border-color:rgba(37,211,102,.45);box-shadow:0 20px 40px -22px rgba(37,211,102,.55);}
.ct-q.wa:hover .ct-q-i{background:var(--wa);color:#04220F;}
.ct-q.wa:hover>svg{color:var(--wa);}

/* ══ FORM + SIDEBAR ══ */
.ct-main{position:relative;padding:clamp(46px,5.5vw,82px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.ct-grid{display:grid;grid-template-columns:1.35fr .65fr;
  gap:clamp(20px,2.6vw,36px);align-items:start;}

.ct-form-card{position:relative;overflow:hidden;
  padding:clamp(26px,3.4vw,44px);border-radius:22px;
  background:linear-gradient(158deg,#16151C,#0E0D12);
  border:1px solid var(--lg);
  box-shadow:0 40px 90px -46px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.05);}
.ct-fc-glow{position:absolute;top:-40%;right:-14%;width:420px;height:420px;
  border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,rgba(232,169,60,.14),transparent 66%);filter:blur(60px);}
.ct-fc-head{position:relative;z-index:2;margin-bottom:clamp(22px,2.6vw,32px);}
.ct-fc-head h2{margin:0 0 8px;font-size:clamp(1.3rem,2.2vw,1.7rem);font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.ct-fc-head p{margin:0;font-size:13.5px;line-height:1.7;color:var(--mute);}

.ct-field-row{position:relative;z-index:2;
  display:grid;grid-template-columns:1fr 1fr;gap:clamp(12px,1.4vw,18px);}
.ct-field{position:relative;z-index:2;display:block;margin-bottom:clamp(14px,1.6vw,20px);}
.ct-field>span{display:block;margin-bottom:9px;
  font-size:11px;font-weight:700;letter-spacing:.11em;text-transform:uppercase;
  color:rgba(238,235,228,.62);}
.ct-field>span i{font-style:normal;color:var(--gold);margin-left:2px;}

.ct-field input,.ct-field textarea,.ct-select select{
  width:100%;padding:14px 16px;border-radius:12px;
  background:rgba(0,0,0,.42);border:1px solid var(--ld);
  color:var(--paper);font-size:14px;font-family:var(--fh);
  outline:none;resize:none;
  transition:border-color .26s,box-shadow .26s,background .26s;}
.ct-field input::placeholder,.ct-field textarea::placeholder{color:#4E4B47;}
.ct-field input:focus,.ct-field textarea:focus,.ct-select select:focus{
  border-color:var(--gold);background:rgba(0,0,0,.6);
  box-shadow:0 0 0 4px rgba(232,169,60,.11);}
.ct-field input.bad,.ct-field textarea.bad{border-color:rgba(224,107,107,.6);}
.ct-field textarea{line-height:1.68;min-height:130px;}

.ct-select{position:relative;}
.ct-select select{appearance:none;-webkit-appearance:none;cursor:pointer;
  padding-right:44px;}
.ct-select select option{background:#13131B;color:var(--paper);}
.ct-select>svg{position:absolute;right:16px;top:50%;transform:translateY(-50%);
  pointer-events:none;color:var(--gold);}

.ct-chips{display:flex;flex-wrap:wrap;gap:8px;}
.ct-chip{padding:10px 16px;border-radius:100px;cursor:pointer;
  background:rgba(255,255,255,.035);border:1px solid var(--ld);
  color:rgba(238,235,228,.7);font-size:12px;font-weight:600;font-family:var(--fh);
  transition:background .26s,border-color .26s,color .26s,transform .26s;}
.ct-chip:hover{border-color:var(--lg);color:#FFF;transform:translateY(-1px);}
.ct-chip.on{background:var(--gold);border-color:var(--gold);color:#1A1203;font-weight:700;
  box-shadow:0 8px 20px -10px rgba(232,169,60,.8);}

.ct-err{display:block;margin-top:7px;font-size:11.5px;font-style:normal;color:var(--bad);}
.ct-err.block{position:relative;z-index:2;margin:0 0 14px;font-size:12.5px;}

.ct-submit{position:relative;z-index:2;display:flex;align-items:center;
  gap:16px;flex-wrap:wrap;margin-top:clamp(6px,1vw,12px);}
.ct-fine{margin:0;flex:1;min-width:200px;font-size:11px;line-height:1.6;color:var(--dim);}

.ct-btn{position:relative;overflow:hidden;isolation:isolate;
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  padding:15px 30px;border-radius:100px;border:1.5px solid transparent;cursor:pointer;
  font-family:var(--fh);font-size:13px;font-weight:700;letter-spacing:.02em;
  text-decoration:none;white-space:nowrap;
  transition:transform .3s,box-shadow .3s,background .3s,color .3s,border-color .3s,opacity .2s;}
.ct-btn.full{width:100%;}
.ct-btn svg{transition:transform .3s;}
.ct-btn.gold{background:linear-gradient(135deg,#FFD98A,#E8A93C 52%,#C08420);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.8),inset 0 1px 0 rgba(255,255,255,.45);}
.ct-btn.gold::before{content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.7) 50%,transparent 62%);
  transform:translateX(-130%);transition:transform .85s var(--ez);}
.ct-btn.gold:hover:not(:disabled){transform:translateY(-2px);
  box-shadow:0 16px 34px -12px rgba(232,169,60,.95);}
.ct-btn.gold:hover:not(:disabled)::before{transform:translateX(130%);}
.ct-btn.gold:hover:not(:disabled) svg{transform:translateX(3px);}
.ct-btn:disabled{opacity:.6;cursor:default;}
.ct-btn.wa{background:linear-gradient(135deg,var(--wa),var(--wa-2));color:#FFF;
  box-shadow:0 10px 24px -12px rgba(37,211,102,.85);}
.ct-btn.wa:hover{transform:translateY(-2px);filter:brightness(1.07);}
.ct-btn.ghost{background:rgba(255,255,255,.04);border-color:var(--ld);color:var(--paper);}
.ct-btn.ghost:hover{border-color:var(--lg);color:var(--gold);background:rgba(232,169,60,.08);}

/* success state */
.ct-done{position:relative;z-index:2;text-align:center;padding:clamp(20px,3vw,40px) 0;}
.ct-done-i{display:grid;place-items:center;width:74px;height:74px;margin:0 auto 22px;
  border-radius:50%;color:var(--ok);
  background:rgba(76,201,138,.1);border:1.5px solid rgba(76,201,138,.35);
  animation:ctPop .5s var(--ez);}
@keyframes ctPop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}}
.ct-done h3{margin:0 0 10px;font-size:1.4rem;font-weight:800;letter-spacing:-.025em;color:#FFF;}
.ct-done p{margin:0 auto 26px;max-width:44ch;font-size:13.5px;line-height:1.75;color:var(--mute);}
.ct-done-acts{display:flex;gap:11px;justify-content:center;flex-wrap:wrap;}

/* ── sidebar ── */
.ct-side{display:flex;flex-direction:column;gap:clamp(14px,1.6vw,20px);}
.ct-panel{padding:clamp(22px,2.4vw,28px);border-radius:18px;
  background:linear-gradient(158deg,rgba(22,21,26,.8),rgba(12,11,15,.9));
  border:1px solid var(--ld);}
.ct-panel.accent{border-color:var(--lg);
  background:linear-gradient(158deg,rgba(38,30,16,.7),rgba(13,11,14,.9));}
.ct-panel h3{display:flex;align-items:center;gap:9px;margin:0 0 16px;
  font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold-lit);}
.ct-panel h3 svg{color:var(--gold);}
.ct-note{margin:14px 0 0;font-size:11.5px;line-height:1.7;color:var(--dim);}
.ct-note.top{margin:0 0 18px;}

.ct-hours{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:0;}
.ct-hours li{display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding:12px 0;border-bottom:1px solid var(--ld);}
.ct-hours li:last-child{border-bottom:none;padding-bottom:0;}
.ct-hours li:first-child{padding-top:0;}
.ct-h-c{font-size:13px;font-weight:700;color:#FFF;flex-shrink:0;}
.ct-h-t{font-size:11px;color:var(--mute);text-align:right;}

.ct-soc{display:flex;gap:10px;flex-wrap:wrap;}
.ct-soc-i{display:grid;place-items:center;width:46px;height:46px;border-radius:14px;
  background:linear-gradient(180deg,#17171F,#101016);
  border:1px solid var(--ld);text-decoration:none;
  transition:transform .3s var(--ez),border-color .3s,background .3s,box-shadow .3s;}
.ct-soc-i svg{transition:transform .3s var(--ez);}
.ct-soc-i:hover{transform:translateY(-4px);}
.ct-soc-i:hover svg{transform:scale(1.1);}
.ct-soc-i.ig{color:#E1306C;}
.ct-soc-i.ig:hover{border-color:rgba(214,36,159,.5);background:rgba(214,36,159,.09);
  box-shadow:0 14px 26px -12px rgba(214,36,159,.6);}
.ct-soc-i.yt{color:#FF3D3D;}
.ct-soc-i.yt:hover{border-color:rgba(255,61,61,.5);background:rgba(255,61,61,.09);
  box-shadow:0 14px 26px -12px rgba(255,61,61,.6);}
.ct-soc-i.tg{color:#26A5E4;}
.ct-soc-i.tg:hover{border-color:rgba(38,165,228,.5);background:rgba(38,165,228,.09);
  box-shadow:0 14px 26px -12px rgba(38,165,228,.6);}
.ct-soc-i.fb{color:#2F80F2;}
.ct-soc-i.fb:hover{border-color:rgba(47,128,242,.5);background:rgba(47,128,242,.09);
  box-shadow:0 14px 26px -12px rgba(47,128,242,.6);}

/* ══ LOCATIONS ══ */
.ct-loc{position:relative;padding:clamp(50px,6vw,88px) 0;
  background:linear-gradient(180deg,#0B0A0E,#08080B);
  border-top:1px solid var(--ld);}
.ct-loc-head{max-width:620px;margin:0 auto clamp(30px,3.6vw,48px);text-align:center;}
.ct-loc-head h2{margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.2rem);font-weight:800;
  letter-spacing:-.025em;line-height:1.16;color:#FFF;}
.ct-loc-head p{margin:0;font-size:14px;line-height:1.72;color:var(--mute);}

.ct-loc-grid{display:grid;grid-template-columns:.9fr 1.1fr;
  gap:clamp(16px,2vw,28px);align-items:stretch;}
.ct-loc-list{display:flex;flex-direction:column;gap:clamp(10px,1.2vw,14px);}

.ct-loc-card{position:relative;overflow:hidden;text-align:left;cursor:pointer;
  padding:clamp(16px,1.8vw,22px);border-radius:16px;
  background:linear-gradient(158deg,rgba(22,21,26,.78),rgba(12,11,15,.88));
  border:1px solid var(--ld);
  transition:border-color .32s,background .32s,transform .32s var(--ez),box-shadow .32s;}
.ct-loc-card::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;
  background:linear-gradient(180deg,var(--gold-lit),var(--gold-dim));
  transform:scaleY(0);transform-origin:top;transition:transform .4s var(--ez);}
.ct-loc-card:hover{border-color:rgba(232,169,60,.4);transform:translateX(3px);}
.ct-loc-card.on{border-color:var(--gold);background:linear-gradient(158deg,rgba(38,30,16,.7),rgba(13,11,14,.9));
  box-shadow:0 18px 40px -22px rgba(232,169,60,.6);}
.ct-loc-card.on::before{transform:scaleY(1);}

.ct-loc-top{display:flex;align-items:center;gap:12px;margin-bottom:14px;}
.ct-flag{font-size:24px;line-height:1;flex-shrink:0;
  filter:drop-shadow(0 2px 6px rgba(0,0,0,.6));}
.ct-loc-name{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;}
.ct-loc-name b{font-size:16px;font-weight:800;letter-spacing:-.02em;color:#FFF;}
.ct-loc-name small{font-size:11px;color:var(--mute);}
.ct-loc-tag{flex-shrink:0;padding:5px 11px;border-radius:100px;
  background:rgba(232,169,60,.12);border:1px solid rgba(232,169,60,.22);
  font-size:9px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;
  color:var(--gold-lit);}

.ct-loc-body{display:flex;flex-direction:column;gap:9px;}
.ct-loc-line{display:flex;align-items:flex-start;gap:10px;
  font-size:12px;line-height:1.55;color:var(--mute);}
.ct-loc-line svg{flex-shrink:0;margin-top:1px;color:var(--gold-dim);}
.ct-loc-card.on .ct-loc-line svg{color:var(--gold);}

.ct-map{position:relative;overflow:hidden;border-radius:18px;min-height:340px;
  border:1px solid var(--lg);background:#0E0D12;
  box-shadow:0 30px 70px -34px rgba(0,0,0,.95);}
.ct-map iframe{position:absolute;inset:0;width:100%;height:100%;border:0;
  filter:grayscale(.9) invert(.92) contrast(.86) brightness(.92) sepia(.16) hue-rotate(2deg);}
.ct-map-scrim{position:absolute;inset:0;pointer-events:none;z-index:2;
  box-shadow:inset 0 0 90px 24px rgba(8,8,11,.7);}
.ct-map-btn{position:absolute;left:16px;bottom:16px;z-index:3;
  display:inline-flex;align-items:center;gap:8px;
  padding:11px 18px;border-radius:100px;text-decoration:none;
  background:rgba(10,9,12,.72);border:1px solid rgba(232,169,60,.35);
  backdrop-filter:blur(12px);
  color:var(--gold-lit);font-size:11.5px;font-weight:700;letter-spacing:.03em;
  transition:background .3s,border-color .3s,transform .3s,color .3s;}
.ct-map-btn:hover{background:var(--gold);border-color:var(--gold);color:#1A1203;
  transform:translateY(-2px);}

/* ══ TAIL ══ */
.ct-tail{padding:clamp(44px,5vw,76px) 0 clamp(52px,6vw,88px);
  background:var(--void);border-top:1px solid var(--ld);}
.ct-tail-grid{display:grid;grid-template-columns:1.15fr .85fr;
  gap:clamp(26px,3.4vw,52px);align-items:start;}
.ct-tail-h{margin:0 0 18px;font-size:11px;font-weight:700;
  letter-spacing:.2em;text-transform:uppercase;color:var(--gold-lit);}

.ct-faqs{border-top:1px solid var(--ld);}
.ct-faq{border-bottom:1px solid var(--ld);}
.ct-faq-q{display:flex;align-items:center;justify-content:space-between;gap:14px;
  width:100%;padding:16px 2px;background:none;border:0;cursor:pointer;text-align:left;
  font-family:var(--fh);font-size:13.5px;font-weight:700;letter-spacing:-.01em;
  color:var(--paper);transition:color .28s;}
.ct-faq-q:hover,.ct-faq.on .ct-faq-q{color:var(--gold);}
.ct-faq-q svg{flex-shrink:0;color:var(--gold-dim);transition:transform .38s var(--ez);}
.ct-faq.on .ct-faq-q svg{transform:rotate(180deg);}
.ct-faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .42s var(--ez);}
.ct-faq.on .ct-faq-a{grid-template-rows:1fr;}
.ct-faq-a>div{overflow:hidden;}
.ct-faq-a p{margin:0;padding:0 26px 18px 2px;font-size:13px;line-height:1.75;color:var(--mute);}

.ct-risk{display:flex;gap:14px;padding:clamp(20px,2.4vw,26px);border-radius:16px;
  background:rgba(232,169,60,.05);border:1px solid var(--lg);}
.ct-risk-i{display:grid;place-items:center;width:36px;height:36px;border-radius:11px;
  flex-shrink:0;background:var(--gold);color:#1A1203;}
.ct-risk strong{display:block;margin-bottom:8px;font-size:11px;font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--gold-lit);}
.ct-risk p{margin:0;font-size:11.5px;line-height:1.85;color:var(--dim);}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:1080px){
  .ct-grid{grid-template-columns:1fr;}
  .ct-side{flex-direction:row;flex-wrap:wrap;}
  .ct-side .ct-panel{flex:1 1 260px;}
  .ct-loc-grid{grid-template-columns:1fr;}
  .ct-map{min-height:300px;order:-1;}
}
@media (max-width:860px){
  .ct-quick{grid-template-columns:1fr;}
  .ct-tail-grid{grid-template-columns:1fr;gap:32px;}
}
@media (max-width:620px){
  .ct-field-row{grid-template-columns:1fr;gap:0;}
  .ct-side{flex-direction:column;}
  .ct-form-card{border-radius:18px;}
  .ct-submit{flex-direction:column;align-items:stretch;}
  .ct-btn{width:100%;}
  .ct-fine{text-align:center;min-width:0;}
  .ct-done-acts .ct-btn{width:100%;}
  .ct-loc-top{flex-wrap:wrap;}
  .ct-loc-tag{order:3;}
  .ct-map{min-height:260px;border-radius:14px;}
  .ct-chip{padding:9px 14px;font-size:11.5px;}
}
@media (prefers-reduced-motion:reduce){
  .ct *{transition-duration:.01ms !important;animation:none !important;}
}
`;
