import Image from "next/image";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { LeadForm } from "@/components/LeadForm";
import { PageLoader } from "@/components/PageLoader";
import { Reveal } from "@/components/Reveal";
import { StickyBar } from "@/components/StickyBar";
import { SuccessionCalculator } from "@/components/SuccessionCalculator";
import { TickIcon } from "@/components/TickIcon";

const FAQ_ITEMS = [
  {
    question: "Is this an online form, or do I speak to a lawyer?",
    answer:
      "You speak to a lawyer. FamilyWill is a lawyer-assisted service, not a fill-in-the-blanks form. A practising lawyer meets you in person across Kerala, or over video anywhere else, explains what each term means, helps you decide how your assets should be divided, and then drafts the Will for you.",
  },
  {
    question: "Why not just use an online will template?",
    answer:
      "Because the hard part is not typing. It is knowing what a clause does, how your particular assets can be split, who should be executor and guardian, and how to word it so it does not get challenged later. That judgement is what a lawyer sitting with you provides, and it is the whole point of what we do.",
  },
  {
    question: "Is a Will drafted this way legally valid in India?",
    answer:
      "Yes. Indian law requires that you are of sound mind, that you sign the Will, and that two witnesses who do not inherit under it sign in your presence. We handle the drafting and the lawyer review. You handle the signing, and we tell you exactly how.",
  },
  {
    question: "I have named nominees everywhere. Isn't that enough?",
    answer:
      "No. A nominee receives the asset on behalf of the estate. They are a receiver, not an owner. The legal heirs are still entitled to it. This is the single most expensive misunderstanding in Indian personal finance, and the reason families end up in court holding a passbook.",
  },
  {
    question: "Who can be a witness?",
    answer:
      "Any two adults of sound mind who do not receive anything under the Will, and who are not the spouse of someone who does. Choose people younger than you, so they are likely to be around to confirm the signing if it is ever questioned. They do not need to read the contents.",
  },
  {
    question: "Should I appoint an executor?",
    answer:
      "It is not mandatory, but it makes life dramatically easier for your family. An executor is the person authorised to collect your assets and distribute them as you have written. Pick someone organised and likely to outlive you, and name a backup. Your lawyer will help you choose.",
  },
  {
    question: "I am an NRI. Which Will do I need?",
    answer:
      "Usually a separate Will covering only your Indian assets, drafted so it does not accidentally revoke your foreign Will. We do this constantly for families across the Gulf, UK, US and Australia, over video, and we coordinate with your Indian tax position where it matters.",
  },
  {
    question: "Are you a law firm?",
    answer:
      "FamilyWill is an estate-planning and documentation service. Consultations and drafting are carried out by independent practising advocates empanelled with us. Where a matter needs court representation, we tell you and connect you to counsel.",
  },
];

export default function HomePage() {
  return (
    <>
      <PageLoader />

      <header className="site-header">
        <div className="wrap nav">
          <a className="logo" href="#top" aria-label="FamilyWill home">
            <Image
              src="/logo.png"
              alt="FamilyWill"
              width={160}
              height={65}
              priority
              className="logo-img"
            />
          </a>
          <nav aria-label="Primary">
            <a href="#check">Succession tool</a>
            <a href="#how">How it works</a>
            <a href="#offer">What we offer</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#faq">FAQs</a>
          </nav>
          <div className="nav-cta">
            <a className="tel" href="tel:+917592912300">
              <svg
                className="tel-icon"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1l-2.2 2.2Z" />
              </svg>
              <span>+91 75929 12300</span>
            </a>
            <a className="btn btn-clay btn-sm nav-book" href="#start">
              <span className="btn-label-full">Book a consultation</span>
              <span className="btn-label-short">Book now</span>
            </a>
          </div>
        </div>
      </header>

      <div id="top" className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Lawyer-assisted Wills for Indian families</p>
            <h1>
              Sit down with a lawyer and decide <em>who inherits what.</em>
            </h1>
            <p className="lede">
              Making a Will is not about filling a form. It is about understanding
              what each clause means and how your assets can actually be divided.
              Our lawyers explain it in plain language, help you decide, and draft
              a Will that holds. In person, or over video.
            </p>
            <div className="hero-cta">
              <a className="btn btn-clay" href="#start">
                Book a consultation
              </a>
              <a className="btn btn-ghost" href="#check">
                See who inherits without a Will
              </a>
            </div>
            <div className="hero-assure">
              <span>
                <TickIcon /> Guided by practising lawyers
              </span>
              <span>
                <TickIcon /> In person across Kerala, or by video anywhere
              </span>
              <span>
                <TickIcon /> Valid across India and for NRIs
              </span>
            </div>
          </div>

          <div
            className="doc"
            role="img"
            aria-label="A Last Will and Testament document, signed"
          >
            <Image
              className="scroll"
              src="/will-document.jpg"
              alt=""
              width={720}
              height={900}
              priority
            />
            <div className="sign-overlay" aria-hidden="true">
              <svg viewBox="0 0 200 60" preserveAspectRatio="xMidYMax meet">
                <path
                  className="sig-path"
                  d="M8 48c4-38 10-38 10-6s-8 20-2 20 12-40 18-40 2 34 10 34 12-30 18-30 6 24 14 24 10-8 90 0"
                />
              </svg>
            </div>
            <div className="seal-badge">
              LAWYER
              <br />
              DRAFTED
            </div>
          </div>
        </div>
      </div>

      <div className="strip">
        <div className="wrap strip-in">
          <span>
            <b>12,000+</b> Wills drafted
          </span>
          <span>
            <b>4.8/5</b> from 900+ reviews
          </span>
          <span>
            <b>Regional languages</b> spoken by our team
          </span>
          <span>
            <b>Serving</b> India, GCC, UK, US, Australia
          </span>
        </div>
      </div>

      <SuccessionCalculator />

      <section>
        <div className="wrap">
          <p className="eyebrow">Three things most families get wrong</p>
          <h2>
            A nominee is not an heir.
            <br />
            A joint account is not a plan.
          </h2>
          <div className="myths">
            <Reveal className="myth">
              <div className="num">01</div>
              <h3>Nominee is not owner</h3>
              <p>
                A nominee is only a caretaker the bank or insurer can hand money
                to. Courts have repeatedly held the nominee must pass it on to the
                legal heirs. Naming a nominee settles nothing.
              </p>
            </Reveal>
            <Reveal className="myth" delay={0.08}>
              <div className="num">02</div>
              <h3>No Will means years, not weeks</h3>
              <p>
                Your family will need a court certificate to claim what you left.
                Fees are charged on the value of the estate, and the wait is
                commonly measured in years, not months.
              </p>
            </Reveal>
            <Reveal className="myth" delay={0.16}>
              <div className="num">03</div>
              <h3>Wording is where Wills fail</h3>
              <p>
                Most Wills that get challenged fail on how they were worded, not
                on whether they existed. That is exactly the part a lawyer sitting
                across from you is there to get right.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="offer-sec" id="offer">
        <div className="wrap">
          <p className="eyebrow">What we help with</p>
          <h2>Two kinds of Will. One careful conversation behind each.</h2>
          <p className="lede">
            Every Will begins with a lawyer walking you through your assets, your
            family and your choices, then drafting it for you and reviewing it
            line by line.
          </p>
          <div className="offers">
            <Reveal className="offer">
              <h3>Single Will</h3>
              <p className="who">
                For one person deciding how their own assets should pass, whether
                the estate is simple or has a few moving parts.
              </p>
              <ul>
                <li>
                  <TickIcon style={{ color: "var(--ok)" }} /> A lawyer explains
                  each term in plain language
                </li>
                <li>
                  <TickIcon style={{ color: "var(--ok)" }} /> Guidance on how
                  your assets can actually be divided
                </li>
                <li>
                  <TickIcon style={{ color: "var(--ok)" }} /> Full asset
                  schedule, executor and guardian clauses
                </li>
                <li>
                  <TickIcon style={{ color: "var(--ok)" }} /> Draft prepared for
                  you and reviewed by a lawyer
                </li>
                <li>
                  <TickIcon style={{ color: "var(--ok)" }} /> Clear signing and
                  witness instructions
                </li>
              </ul>
              <a className="btn btn-ghost" href="#start">
                Book a consultation
              </a>
            </Reveal>
            <Reveal className="offer pop" delay={0.1}>
              <h3>Joint or Mirror Will</h3>
              <p className="who">
                For couples who want to protect each other and plan together, so
                that whichever spouse goes first, the plan still holds.
              </p>
              <ul>
                <li>
                  <TickIcon style={{ color: "var(--ok)" }} /> Everything in a
                  Single Will, for both spouses
                </li>
                <li>
                  <TickIcon style={{ color: "var(--ok)" }} /> Matching mirror
                  Wills, or a single joint Will
                </li>
                <li>
                  <TickIcon style={{ color: "var(--ok)" }} /> Guardian
                  appointment for minor children
                </li>
                <li>
                  <TickIcon style={{ color: "var(--ok)" }} /> Survivorship and
                  residuary clauses handled
                </li>
                <li>
                  <TickIcon style={{ color: "var(--ok)" }} /> One conversation
                  covering the whole family
                </li>
              </ul>
              <a className="btn btn-clay" href="#start">
                Book a consultation
              </a>
            </Reveal>
          </div>
          <Reveal className="upsell">
            <p>
              <b>Business, trust or large estate?</b> Private trusts, family
              constitutions and business succession sit with our senior practice,
              TrueLegacy, the same team, a deeper engagement.
            </p>
            <a
              className="btn btn-clay"
              href="https://www.truelegacyindia.com/"
              target="_blank"
              rel="noopener"
            >
              Go to TrueLegacy
            </a>
          </Reveal>
        </div>
      </section>

      <section id="how">
        <div className="wrap">
          <p className="eyebrow">Four steps, start to signature</p>
          <h2>Guided the whole way. You are never left with a blank form.</h2>
          <div className="steps">
            <Reveal className="step">
              <div className="n">STEP ONE</div>
              <h3>Book a consultation</h3>
              <p>
                Leave your number and pick a time. Meet a lawyer in person across
                Kerala, or over video wherever you are. No cost to talk it through
                first.
              </p>
            </Reveal>
            <Reveal className="step" delay={0.07}>
              <div className="n">STEP TWO</div>
              <h3>Understand your choices</h3>
              <p>
                The lawyer walks you through your assets and family, explains what
                each option means, and helps you decide how everything should be
                divided. This is the part a form cannot do.
              </p>
            </Reveal>
            <Reveal className="step" delay={0.14}>
              <div className="n">STEP THREE</div>
              <h3>We draft it for you</h3>
              <p>
                Your Will is drafted from that conversation and reviewed line by
                line for gaps, contradictions and anything that could invite a
                challenge later.
              </p>
            </Reveal>
            <Reveal className="step" delay={0.21}>
              <div className="n">STEP FOUR</div>
              <h3>Sign with two witnesses</h3>
              <p>
                You receive the final Will and a one-page signing sheet. We tell
                you exactly where to sign, who can witness and what to avoid.
                Witnesses must not inherit under the Will.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="about-sec" id="about">
        <div className="wrap">
          <p className="eyebrow">About us</p>
          <div className="about">
            <div>
              <h2>We do the one thing families keep putting off.</h2>
              <p className="lede">
                FamilyWill exists to make Will-making feel possible for an
                ordinary Indian family, not just for the wealthy with a family
                lawyer on call.
              </p>
              <p>
                Most people avoid making a Will because they do not know what the
                terms mean or how their assets can be split fairly. So they wait,
                and the cost of waiting lands on the people they love. We fix that
                by putting a practising lawyer across the table from you, not a
                form on a screen, to explain, guide and draft.
              </p>
              <p>
                We are part of the NexGrowth group of advisory brands, based in
                Kochi, Kerala, and we work with families across India and the
                Gulf. For high-value estates, trusts and business succession, our
                senior practice TrueLegacy takes over.
              </p>
              <a className="btn btn-ink" href="#start">
                Talk to us
              </a>
            </div>
            <div className="about-card">
              <h3>Why families trust us</h3>
              <ul className="about-list">
                <li>
                  <TickIcon />
                  <div>
                    <b>Lawyer-led, not template-led</b>
                    <span>Real advice from practising lawyers, in your language.</span>
                  </div>
                </li>
                <li>
                  <TickIcon />
                  <div>
                    <b>In person where it matters</b>
                    <span>
                      Sit-down consultations across Kerala, video everywhere else.
                    </span>
                  </div>
                </li>
                <li>
                  <TickIcon />
                  <div>
                    <b>Built for NRIs</b>
                    <span>
                      Separate Indian-asset Wills that respect your foreign Will.
                    </span>
                  </div>
                </li>
                <li>
                  <TickIcon />
                  <div>
                    <b>Private by default</b>
                    <span>
                      Your details stay between you and the reviewing lawyer.
                    </span>
                  </div>
                </li>
                <li>
                  <TickIcon />
                  <div>
                    <b>Backed by TrueLegacy</b>
                    <span>
                      Senior succession expertise when your estate needs it.
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="feat-sec">
        <div className="wrap">
          <p className="eyebrow">What is included</p>
          <h2>Everything a Will needs to survive a challenge.</h2>
          <div className="feats">
            <Reveal className="feat">
              <h3>
                <TickIcon /> Lawyer consultation
              </h3>
              <p>
                A practising lawyer explains your options and helps you decide, in
                person or by video, in your own language.
              </p>
            </Reveal>
            <Reveal className="feat" delay={0.05}>
              <h3>
                <TickIcon /> Joint and mirror Wills
              </h3>
              <p>
                Two matching Wills for couples, so that whichever of you goes
                first, the plan holds and the survivor is protected.
              </p>
            </Reveal>
            <Reveal className="feat" delay={0.1}>
              <h3>
                <TickIcon /> Guardian for minor children
              </h3>
              <p>
                Name who raises your children and who manages their money until
                they are old enough. The single most-skipped clause.
              </p>
            </Reveal>
            <Reveal className="feat" delay={0.15}>
              <h3>
                <TickIcon /> Executor appointment
              </h3>
              <p>
                Appoint the person who will carry out your wishes, and a backup,
                in case the first cannot.
              </p>
            </Reveal>
            <Reveal className="feat" delay={0.2}>
              <h3>
                <TickIcon /> Full asset schedule
              </h3>
              <p>
                Bank accounts, demat, mutual funds, PF, insurance, property, gold,
                lockers and digital accounts, listed so nothing is lost.
              </p>
            </Reveal>
            <Reveal className="feat" delay={0.25}>
              <h3>
                <TickIcon /> Residuary clause
              </h3>
              <p>
                Covers everything you forgot to list and everything you acquire
                later, so the Will does not go stale.
              </p>
            </Reveal>
            <Reveal className="feat" delay={0.3}>
              <h3>
                <TickIcon /> Built for NRIs
              </h3>
              <p>
                Separate Indian-asset Wills, cross-border clauses and video
                consultations across time zones.
              </p>
            </Reveal>
            <Reveal className="feat" delay={0.35}>
              <h3>
                <TickIcon /> Your language
              </h3>
              <p>
                Malayalam, Hindi, Tamil, Kannada, Telugu and more, spoken on the
                call and available in the draft.
              </p>
            </Reveal>
            <Reveal className="feat" delay={0.4}>
              <h3>
                <TickIcon /> WhatsApp support
              </h3>
              <p>
                Ask a question and get a person, not a bot. Monday to Saturday,
                9am to 7pm IST.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="services">
        <div className="wrap">
          <p className="eyebrow">Also handled by our team</p>
          <h2>Beyond the Will.</h2>
          <p className="lede">
            A Will is one document. Families usually need a few others during your
            lifetime. Our lawyers handle these too.
          </p>
          <div className="addons">
            <a className="addon" href="#start">
              Single Will
            </a>
            <a className="addon" href="#start">
              Joint &amp; mirror Wills
            </a>
            <a className="addon" href="#start">
              Power of Attorney
            </a>
            <a className="addon" href="#start">
              Legal consultation
            </a>
            <a className="addon" href="#start">
              Gift Deed
            </a>
            <a className="addon" href="#start">
              Living Will / advance directive
            </a>
            <a className="addon" href="#start">
              Will custody
            </a>
            <a className="addon" href="#start">
              Will proofreading
            </a>
            <a className="addon" href="#start">
              Family settlement deed
            </a>
            <a className="addon" href="#start">
              Private family trust
            </a>
          </div>
        </div>
      </section>

      {/* Temporarily hidden: client testimonials & stats section
      <section className="rev-sec">
        <div className="wrap">
          <p className="eyebrow">From families we have worked with</p>
          <h2>The relief is the product.</h2>
          <div className="revs">
            <Reveal className="rev">
              <div className="stars">★★★★★</div>
              <p>
                I kept putting it off for eleven years because I did not understand
                how to divide things fairly. The lawyer sat with us and explained
                everything. My wife did hers the same week.
              </p>
              <cite>Suresh N.</cite>
              <small>Retired bank manager, Thrissur</small>
            </Reveal>
            <Reveal className="rev" delay={0.08}>
              <div className="stars">★★★★★</div>
              <p>
                I am in Dubai and my parents property is in Kochi. Over video they
                explained exactly which assets my Indian Will should cover and
                which it should not. Nobody had told me there was a difference.
              </p>
              <cite>Faisal A.</cite>
              <small>NRI, Dubai</small>
            </Reveal>
            <Reveal className="rev" delay={0.16}>
              <div className="stars">★★★★★</div>
              <p>
                After my father died without a Will, we spent two and a half years
                and a lot of money in court. I made mine the month it ended. I do
                not want my children doing that.
              </p>
              <cite>Latha M.</cite>
              <small>School teacher, Ernakulam</small>
            </Reveal>
          </div>
          <div className="stats">
            <Reveal className="stat">
              <b>12,000+</b>
              <span>Wills drafted</span>
            </Reveal>
            <Reveal className="stat" delay={0.06}>
              <b>4.8/5</b>
              <span>Average rating</span>
            </Reveal>
            <Reveal className="stat" delay={0.12}>
              <b>18</b>
              <span>Languages spoken</span>
            </Reveal>
            <Reveal className="stat" delay={0.18}>
              <b>5</b>
              <span>Countries served</span>
            </Reveal>
          </div>
        </div>
      </section>
      */}

      <section id="faq">
        <div className="wrap">
          <p className="eyebrow">Questions we get every day</p>
          <h2>Plain answers.</h2>
          <FaqAccordion items={FAQ_ITEMS} defaultOpen={0} />
        </div>
      </section>

      <section className="lead-sec" id="start">
        <div className="wrap lead">
          <div>
            <p className="eyebrow">Start here</p>
            <h2>
              Book a conversation today, so your family does not lose years later.
            </h2>
            <p className="lede">
              Leave your number and we will call you back to set up a consultation
              with a lawyer. No obligation, and no sales script.
            </p>
            <div className="hero-assure" style={{ marginTop: "1.4rem" }}>
              <span>
                <TickIcon /> Callback within one working day
              </span>
              <span>
                <TickIcon /> Mon to Sat, 9am to 7pm IST
              </span>
            </div>
            <a
              className="btn btn-wa"
              href="https://wa.me/917592912300?text=Hi%2C%20I%20want%20to%20book%20a%20Will%20consultation"
              target="_blank"
              rel="noopener"
              style={{ marginTop: "1.4rem" }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="#fff"
                aria-hidden="true"
              >
                <path d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.2-.7.2s-.8 1-.9 1.2c-.2.2-.3.2-.6.1s-1.3-.5-2.4-1.5c-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5 0-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.4M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2m0 18.2c-1.6 0-3.2-.4-4.5-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
          <LeadForm />
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="f-grid">
            <div className="f-brand">
              <a className="logo" href="#top">
                <Image
                  src="/logo-light.png"
                  alt="FamilyWill"
                  width={140}
                  height={57}
                  unoptimized
                />
              </a>
              <p>
                Lawyer-assisted Wills and succession help for ordinary Indian
                families. Part of the NexGrowth group of advisory brands.
              </p>
            </div>
            <div>
              <h4>Wills</h4>
              <ul>
                <li>
                  <a href="#offer">Single Will</a>
                </li>
                <li>
                  <a href="#offer">Joint &amp; mirror Wills</a>
                </li>
                <li>
                  <a href="#services">Will custody</a>
                </li>
                <li>
                  <a href="#services">Will proofreading</a>
                </li>
                <li>
                  <a href="#how">How it works</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Other services</h4>
              <ul>
                <li>
                  <a href="#services">Power of Attorney</a>
                </li>
                <li>
                  <a href="#services">Legal consultation</a>
                </li>
                <li>
                  <a href="#services">Gift Deed</a>
                </li>
                <li>
                  <a href="#services">Living Will</a>
                </li>
                <li>
                  <a href="#services">Family settlement deed</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li>
                  <a href="#check">Free succession tool</a>
                </li>
                <li>
                  <a href="#about">About us</a>
                </li>
                <li>
                  <a href="#faq">FAQs</a>
                </li>
                <li>
                  <a href="#start">Contact us</a>
                </li>
                <li>
                  <Link href="/terms-and-conditions">Terms of Use</Link>
                </li>
                <li>
                  <a
                    href="https://www.truelegacy.in/"
                    target="_blank"
                    rel="noopener"
                  >
                    TrueLegacy (HNI)
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="disclaim">
            FamilyWill provides lawyer-assisted estate-planning and documentation
            services. Consultations and drafting are carried out by independent
            practising advocates empanelled with us. We are not a law firm and do
            not provide court representation. Information on this website,
            including the succession tool, is general and illustrative. It is not
            legal or tax advice, and outcomes depend on your full circumstances.
          </div>
          <div className="f-bottom">
            <span>© 2026 FamilyWill, Kochi, Kerala</span>
            <span>
              <Link href="/terms-and-conditions">Terms of Use</Link>
              {" · "}
              <a href="mailto:hello@familywill.in">hello@familywill.in</a>
              {" · "}
              <a href="tel:+917592912300">+91 75929 12300</a>
            </span>
          </div>
        </div>
      </footer>

      <a
        className="wa"
        href="https://wa.me/917592912300?text=Hi%2C%20I%20want%20to%20make%20a%20Will"
        target="_blank"
        rel="noopener"
        aria-label="Chat with us on WhatsApp"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="#fff"
          aria-hidden="true"
        >
          <path d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.2-.7.2s-.8 1-.9 1.2c-.2.2-.3.2-.6.1s-1.3-.5-2.4-1.5c-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5 0-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.4M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2m0 18.2c-1.6 0-3.2-.4-4.5-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2" />
        </svg>
      </a>

      <StickyBar />
    </>
  );
}
