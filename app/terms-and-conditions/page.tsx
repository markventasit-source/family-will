import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use | FamilyWill",
  description:
    "Terms of Use governing access to www.familywill.in and the estate planning services provided by Waxseal Fintech Private Limited (Family Will).",
};

const TOC_ITEMS = [
  { id: "overview", label: "1. Overview of Our Services" },
  { id: "features", label: "2. Features of the Website" },
  { id: "modifications", label: "3. Modifications to the Terms of Use" },
  { id: "availability", label: "4. Availability of the Website" },
  { id: "eligibility", label: "5. Eligibility to Use the Website and Our Services" },
  { id: "engaging", label: "6. Engaging Our Services" },
  { id: "process", label: "7. How Our Guidance Process Works" },
  { id: "execution", label: "8. Execution, Registration and Safe Custody" },
  { id: "fees", label: "9. Fees and Payments" },
  { id: "confidentiality", label: "10. Confidentiality and Data Protection" },
  { id: "jurisdiction", label: "11. Jurisdiction and Personal Laws" },
  { id: "changes-in-law", label: "12. Changes in Law" },
  { id: "articles", label: "13. Articles, News and Brochures" },
  { id: "prohibited-use", label: "14. Prohibited Use" },
  { id: "privacy-policy", label: "15. Privacy Policy" },
  { id: "ip", label: "16. Intellectual Property and Licence" },
  { id: "liability", label: "17. Limitation of Liability" },
  { id: "indemnification", label: "18. Indemnification" },
  { id: "violations", label: "19. Violations and Termination" },
  { id: "communications", label: "20. User Communications" },
  { id: "governing-law", label: "21. Governing Law and Resolution of Disputes" },
  { id: "grievance", label: "22. Grievance Officer" },
  { id: "notices", label: "23. Notices" },
  { id: "severability", label: "24. Severability and Waiver" },
  { id: "entire-agreement", label: "25. Entire Agreement" },
  { id: "contact-us", label: "Contact Us" },
];

export default function TermsAndConditionsPage() {
  return (
    <>
      <header className="site-header">
        <div className="wrap nav">
          <Link className="logo" href="/" aria-label="FamilyWill home">
            <Image
              src="/logo.png"
              alt="FamilyWill"
              width={160}
              height={65}
              priority
              className="logo-img"
            />
          </Link>
          <nav aria-label="Primary">
            <Link href="/#check">Succession tool</Link>
            <Link href="/#how">How it works</Link>
            <Link href="/#offer">What we offer</Link>
            <Link href="/#about">About</Link>
            <Link href="/#services">Services</Link>
            <Link href="/#faq">FAQs</Link>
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
            <Link className="btn btn-clay btn-sm nav-book" href="/#start">
              <span className="btn-label-full">Book a consultation</span>
              <span className="btn-label-short">Book now</span>
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="legal-hero">
          <div className="wrap">
            <Link className="legal-back" href="/">
              ← Back to home
            </Link>
            <p className="eyebrow">Legal</p>
            <h1>Family Will – Terms of Use</h1>
            <div className="legal-meta">
              <span>
                <b>Last Updated:</b> 18-12-2026
              </span>
              <span>
                <b>Operator:</b> Waxseal Fintech Private Limited
              </span>
            </div>
          </div>
        </section>

        <section className="legal-sec">
          <div className="wrap legal-layout">
            <aside className="legal-toc" aria-label="Contents">
              <h2>Contents</h2>
              <ol>
                {TOC_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </li>
                ))}
              </ol>
            </aside>

            <article className="legal-body">
              <div className="legal-intro">
                <p>
                  This document sets out the Terms of Use under which users and
                  clients (“User”, “Client”, “you” and “your”) may use the
                  website{" "}
                  <a
                    href="https://www.familywill.in"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    www.familywill.in
                  </a>{" "}
                  (“Website”) and the services offered through it, which is
                  operated by Waxseal Fintech Private Limited, Second Floor,
                  Imperial Amity, NH Bypass, Chalikkavattom, Ernakulam, Kerala –
                  682019, India, CIN:U74999KL2020PTC062730, a company duly
                  constituted under the laws of India (“Family Will”, “we”, “us”
                  and “our”).
                </p>
                <p>
                  This document is an electronic record in terms of the
                  Information Technology Act, 2000 and the rules made under it,
                  as amended. It is generated by a computer system and does not
                  require any physical or digital signature. It is published in
                  accordance with Rule 3(1) of the Information Technology
                  (Intermediary Guidelines and Digital Media Ethics) Rules,
                  2021, which require the publication of the rules and
                  regulations, privacy policy and user agreement for access to
                  or use of the Website.
                </p>
                <p>
                  We may revise, update or modify these Terms of Use from time
                  to time. Unless stated otherwise in the revision, the revised
                  Terms take effect when they are posted on the Website (the
                  “Last Updated” date above). Please review them periodically.
                  Your continued use of the Website after changes are posted is
                  your acceptance of the changes.
                </p>
                <p>
                  Please read these Terms of Use carefully. By accessing or
                  using the Website, or by engaging our services, you agree to
                  be bound by them. Any new feature that adds to or enhances the
                  Website or our services is also subject to these Terms.
                </p>
                <p>
                  By registering on the Website, submitting an enquiry, or
                  engaging us, you confirm that you are at least eighteen years
                  of age, legally competent, and entering into a legally binding
                  agreement with us in respect of your use of the Website and
                  our services.
                </p>
                <p>
                  Our practices on the collection, use and storage of your
                  information are explained in our Privacy Policy. You agree
                  that a printed version of this Agreement, and any electronic
                  communication between you and Family Will, is admissible in
                  judicial or administrative proceedings to the same extent and
                  on the same conditions as other business records originally
                  generated and maintained in printed form.
                </p>
              </div>

              <section id="overview" className="legal-clause">
                <h2>1. Overview of Our Services</h2>
                <p>
                  Family Will provides estate planning services, including
                  guidance on drafting a Will, for individuals and families in
                  India, and for persons resident outside India who hold assets
                  in India. Our guidance is tailored individually to each
                  Client, based on the Client’s family structure, assets,
                  personal law and wishes. We do not offer any do-it-yourself or
                  automated Will-writing software, and no document is generated
                  automatically through the Website.
                </p>
                <p>Our services may include:</p>
                <ul>
                  <li>
                    an initial consultation to understand your family, assets
                    and objectives;
                  </li>
                  <li>
                    guidance on the type of Will that suits your circumstances
                    (for example, a single Will, joint Will, mirror Will or
                    mutual Will);
                  </li>
                  <li>
                    guidance in drafting your Will, with review stages as
                    described in Clause 7;
                  </li>
                  <li>
                    review of an existing Will or allied succession documents;
                  </li>
                  <li>
                    guidance on execution, attestation, safe custody,
                    translation, and (where you choose) registration of the Will
                    under Indian law;
                  </li>
                  <li>
                    recommendation of advocates, notaries or other service
                    providers for registration and notarisation at locations
                    listed on the Website; and
                  </li>
                  <li>
                    recommendation of persons or bodies who can act as custodian
                    or executor of a Will, where requested.
                  </li>
                </ul>
                <p>
                  Family Will is not a law firm and does not claim to be one.
                  Our services are delivered by our team of Estate Planners, who
                  guide you in preparing your Will.
                </p>
                <p>
                  The Website content and the information provided are meant to
                  guide you in the creation of your Will and other estate
                  planning documents. The information and guidance we provide do
                  not constitute legal, financial or tax advice.
                </p>
              </section>

              <section id="features" className="legal-clause">
                <h2>2. Features of the Website</h2>
                <p>
                  When using the Website you are subject to these Terms and to
                  any additional guidelines or rules posted for specific
                  features or services (the “Guidelines”). All such Guidelines
                  are incorporated into these Terms by reference.
                </p>
              </section>

              <section id="modifications" className="legal-clause">
                <h2>3. Modifications to the Terms of Use</h2>
                <p>
                  We may, at our discretion, change, modify, add or remove
                  portions of these Terms and any Guidelines at any time. Your
                  continued use of the Website after changes are posted
                  constitutes your binding acceptance. Amended terms take effect
                  when first posted on the Website. Additional or different
                  terms may apply to services provided through our partners,
                  business associates or referral partners, and you should read
                  those before using such services.
                </p>
                <p>
                  Changes to these Terms will not alter the scope, fee or
                  timeline of a service you have already engaged us for, unless
                  you agree in writing.
                </p>
              </section>

              <section id="availability" className="legal-clause">
                <h2>4. Availability of the Website</h2>
                <p>
                  The Website, and the content, features or services on it, may
                  change or be discontinued at any time without notice. Content
                  on the Website may be out of date, and we make no commitment
                  to update it.
                </p>
              </section>

              <section id="eligibility" className="legal-clause">
                <h2>5. Eligibility to Use the Website and Our Services</h2>
                <p>
                  By using the Website or engaging our services, you represent
                  and warrant that:
                </p>
                <ul>
                  <li>
                    all information and documents you give us are truthful,
                    current, complete and accurate;
                  </li>
                  <li>
                    your use of the Website and our services does not violate
                    any applicable law or regulation; and
                  </li>
                  <li>
                    you are at least 18 years of age and legally competent to
                    make a Will.
                  </li>
                </ul>
                <p>
                  A Will can only be made by a person of sound mind who is not a
                  minor. We may decline or discontinue our services at any time
                  if we have reason to doubt your capacity, or if we believe the
                  Will is being made under coercion, undue influence or fraud.
                </p>
              </section>

              <section id="engaging" className="legal-clause">
                <h2>6. Engaging Our Services</h2>
                <ul>
                  <li>
                    To engage us, you must contact us through the Website,
                    email, phone or in person, using the details on the Website.
                    We will revert with the process, scope of work and fee.
                  </li>
                  <li>
                    Our services begin only when (a) you have accepted our
                    written proposal or engagement letter, and (b) the agreed
                    fee, or the first instalment of it, has been received.
                  </li>
                  <li>
                    You may be asked to create an account or share your
                    registration details (name, email, city, phone number) so
                    that we can communicate with you. You must give accurate
                    details and keep them updated.
                  </li>
                  <li>
                    We may refuse to accept an engagement, or terminate an
                    account, with or without cause or notice (other than notice
                    required by law) where, for example, a person uses another
                    individual’s name, email or personal information, or
                    provides incomplete or improper details. We are not liable
                    for loss arising from such refusal or termination, except
                    for a refund of any fee for work not yet done, as per Clause
                    10.
                  </li>
                </ul>
              </section>

              <section id="process" className="legal-clause">
                <h2>7. How Our Guidance Process Works</h2>
                <ul>
                  <li>
                    <strong>Information gathering.</strong> You will give us
                    details of your family members, assets, liabilities,
                    intended beneficiaries, executors, guardians and any special
                    wishes, together with the documents we ask for. Please read
                    the questionnaire and checklist carefully.
                  </li>
                  <li>
                    <strong>Guidance on drafting.</strong> Our Estate Planners
                    will guide you in preparing the first draft of your Will,
                    based on your instructions and your applicable personal law.
                  </li>
                  <li>
                    <strong>Review.</strong> You will have the opportunity to
                    review and give feedback. The standard process includes a
                    first draft, your feedback, a second draft and a final
                    draft. Requests beyond the scope agreed in the proposal may
                    be charged separately.
                  </li>
                  <li>
                    <strong>Timeline.</strong> Preparation of your Will with our
                    guidance is ordinarily completed within 60 days of receipt
                    of payment, including the first draft, feedback, second
                    draft and final draft. This assumes that you give complete
                    information and respond promptly. If delay in sharing
                    information or feedback causes the timeline to exceed 60
                    days, we may fix a revised final deadline and/or change the
                    payment terms.
                  </li>
                  <li>
                    <strong>Final draft.</strong> Once you approve the final
                    draft, we will share it in the format agreed, with execution
                    instructions. The Will becomes legally effective only when
                    it is signed and attested as required by law (see Clause 8).
                  </li>
                </ul>
                <p>
                  You must read and verify the entire draft, including names,
                  addresses, property descriptions, relationships and shares,
                  before you approve it. We rely on the information and
                  documents you provide, and we do not independently verify
                  title to property, the accuracy of asset details, or the
                  identity of beneficiaries unless this is expressly part of the
                  agreed scope.
                </p>
                <p>
                  The Will remains your own document. Our role is to guide you
                  in preparing it, and the decisions and contents of the Will
                  are yours.
                </p>
                <p>
                  We will tell you if your instructions raise issues that are
                  outside our scope, for example complex cross-border assets,
                  tax structuring or a family trust, and will recommend suitable
                  alternatives or separate engagement.
                </p>
              </section>

              <section id="execution" className="legal-clause">
                <h2>8. Execution, Registration and Safe Custody</h2>
                <ul>
                  <li>
                    A Will must be signed by you, in the presence of at least
                    two witnesses, each of whom must also sign in your presence,
                    as required by the Indian Succession Act, 1925 and other
                    applicable law. Registration of a Will is optional, but may
                    be advisable. We will give you instructions, but execution
                    is your responsibility. A Will that is not properly executed
                    may be invalid. Stamp paper is not generally required for a
                    Will. Where you choose to register, registration fees and
                    other charges are payable separately by you, unless agreed
                    otherwise in writing.
                  </li>
                  <li>
                    You should keep the original Will in a safe place and tell
                    your executor where it is. We are not liable for loss of or
                    damage to the Will once it has been handed over to you.
                  </li>
                </ul>
              </section>

              <section id="fees" className="legal-clause">
                <h2>9. Fees and Payments</h2>
                <ul>
                  <li>
                    Our fees are set out in our written proposal or engagement
                    letter. Fees are payable by NEFT, UPI, cheque or through a
                    payment gateway, as stated on the Website or in the
                    proposal.
                  </li>
                  <li>
                    If you pay through a payment gateway, gateway charges may be
                    recovered from you.
                  </li>
                  <li>
                    All fees are exclusive of Goods and Services Tax (GST) and
                    any other applicable taxes, which will be charged at the
                    prevailing rates.
                  </li>
                  <li>
                    Registration fees, stamp duty, notary charges, courier
                    charges, translation charges and travel costs are not
                    included in our fees unless stated.
                  </li>
                </ul>
              </section>

              <section id="confidentiality" className="legal-clause">
                <h2>10. Confidentiality and Data Protection</h2>
                <ul>
                  <li>
                    We treat all information you share with us as confidential.
                    We use it only to provide the services you engaged us for,
                    and share it only with the team members, advisers or service
                    providers who need it for that purpose, and who are bound by
                    confidentiality, or where required by law.
                  </li>
                  <li>
                    Because we guide you in preparing your Will, our Estate
                    Planners will have access to the information and documents
                    you give us. We use reasonable security practices and
                    procedures, as required under the Information Technology
                    Act, 2000 and the Digital Personal Data Protection Act, 2023
                    [and rules], to protect this information.
                  </li>
                  <li>
                    We retain your personal data and draft documents for as long
                    as necessary for the services, for compliance with law and
                    for our records, and [for 3 years] after the engagement
                    ends. You may request correction or erasure of your personal
                    data, subject to our legal retention obligations. Details
                    are in our Privacy Policy.
                  </li>
                  <li>
                    We do not hold your Will. After final delivery, you are
                    responsible for storing the executed Will safely.
                  </li>
                  <li>
                    Sending unencrypted information by email or other electronic
                    means carries some risk. You agree to this risk, and may ask
                    us for a more secure way of sharing documents.
                  </li>
                </ul>
              </section>

              <section id="jurisdiction" className="legal-clause">
                <h2>11. Jurisdiction and Personal Laws</h2>
                <ul>
                  <li>
                    Our services are designed for the application of Indian law
                    and for Indian citizens and Non-Resident Indians who hold
                    assets or property in India.
                  </li>
                  <li>
                    Succession in India is governed by the personal law
                    applicable to you. The Will prepared with our guidance will
                    follow the law that applies to your religion and
                    circumstances, for example the Hindu Succession Act, 1956,
                    the Indian Succession Act, 1925 or Muslim personal law. We
                    will ask you for details such as your religion and family
                    structure for this purpose.
                  </li>
                  <li>
                    For Muslim Clients, the power to bequeath under Muslim
                    personal law is generally limited to one-third of the net
                    estate, unless the legal heirs consent. Our guidance will
                    take this into account, and we will explain its effect to
                    you.
                  </li>
                  <li>
                    If you hold assets outside India, we recommend that you make
                    a separate Will in that country in accordance with its local
                    laws, through a local lawyer. Any consequences arising from
                    including foreign assets in an Indian Will without local
                    advice are at your own risk.
                  </li>
                  <li>
                    Certain assets pass outside a Will, for example assets with
                    a valid nomination, jointly held assets with survivorship,
                    or assets held in a trust, and may be subject to specific
                    rules. We will tell you where this affects your plan, but
                    you are responsible for keeping nominations and ownership
                    records consistent with your Will.
                  </li>
                </ul>
              </section>

              <section id="changes-in-law" className="legal-clause">
                <h2>12. Changes in Law</h2>
                <ul>
                  <li>
                    We try to keep the Website and guidance accurate and
                    current, but the law changes frequently, and we cannot
                    guarantee that all information on the Website is completely
                    current.
                  </li>
                  <li>
                    The law differs between jurisdictions and is subject to
                    interpretation by different courts.
                  </li>
                  <li>
                    A Will is a personal document and no general information can
                    fit every circumstance.
                  </li>
                  <li>
                    The Website’s legal information is not legal advice and is
                    not guaranteed to be correct, complete or up to date. For
                    advice on a specific problem, please consult your own
                    advocate.
                  </li>
                  <li>
                    A Will reflects the law and your circumstances on the date
                    it is made. You should review your Will after major life
                    events (marriage, birth, death, divorce, acquisition or sale
                    of property) and on changes in law. Reviewing or updating a
                    Will after delivery is a separate service unless agreed
                    otherwise.
                  </li>
                </ul>
              </section>

              <section id="articles" className="legal-clause">
                <h2>13. Articles, News and Brochures</h2>
                <ul>
                  <li>
                    We may display articles, information and brochures on wills,
                    succession and estate planning in India.
                  </li>
                  <li>
                    We decide, in our sole discretion, the type of content
                    displayed, and how long and in what manner it is displayed.
                  </li>
                  <li>
                    Views in articles are based on the developments in law at
                    the time of writing. We do not warrant their accuracy or
                    completeness, and they are general information, not advice
                    for your specific situation.
                  </li>
                  <li>
                    You should verify the accuracy of content before acting on
                    it. We are not liable for loss or claims arising from acts
                    or omissions based solely on articles or other information
                    on the Website. You may tell us of any error.
                  </li>
                </ul>
              </section>

              <section id="prohibited-use" className="legal-clause">
                <h2>14. Prohibited Use</h2>
                <p>
                  As a condition of using the Website, you will not use it for
                  any purpose that is unlawful or prohibited by these Terms. In
                  particular, you agree not to:
                </p>
                <ul>
                  <li>
                    access the Website from territories where its contents are
                    illegal;
                  </li>
                  <li>
                    use the materials other than for approved commercial or
                    non-commercial purposes;
                  </li>
                  <li>
                    use the Website in a way that may damage, disable,
                    overburden or impair it, or interfere with any other
                    person’s use of it;
                  </li>
                  <li>upload or spread viruses, worms or other malicious code;</li>
                  <li>
                    remove, circumvent, disable or interfere with any security
                    feature or any feature that restricts the copying or use of
                    content;
                  </li>
                  <li>
                    attempt to gain unauthorised access to the Website, other
                    accounts, systems or networks, through hacking, password
                    mining or any other means;
                  </li>
                  <li>modify the Website, or use modified versions of it;</li>
                  <li>
                    use any robot, spider, scraper or other automated means to
                    access the Website without our written permission;
                  </li>
                  <li>
                    frame, or use meta tags, hidden text or deep links involving
                    our trademarks, logos or the Website’s name without our
                    written consent;
                  </li>
                  <li>
                    send junk mail or unsolicited promotional material to other
                    Users; or
                  </li>
                  <li>
                    publish or submit information that is unlawful, defamatory,
                    harassing, threatening, hateful, racially offensive or
                    otherwise objectionable; that violates another person’s
                    privacy; that is sexually explicit; that encourages criminal
                    conduct; that contains another person’s personal information
                    without consent; that uses false or misleading email
                    addresses; that infringes any trademark, copyright or other
                    intellectual property; that contains harmful code; or that
                    advertises or sells goods or services.
                  </li>
                </ul>
              </section>

              <section id="privacy-policy" className="legal-clause">
                <h2>15. Privacy Policy</h2>
                <p>
                  All personal information connected with our services is
                  subject to our Privacy Policy, which is incorporated into
                  these Terms by reference. By accepting these Terms, you agree
                  to the Privacy Policy.
                </p>
              </section>

              <section id="ip" className="legal-clause">
                <h2>16. Intellectual Property and Licence</h2>
                <ul>
                  <li>
                    <strong>Ownership.</strong> The content of the Website,
                    including text, graphics, logos, images, page headers and
                    footers, button icons, scripts, service names, templates and
                    the name and mark “Family Will”, is owned by or licensed to
                    us and protected by intellectual property laws. You may copy
                    the content for your own personal, non-commercial use,
                    provided you do not alter it or remove any copyright,
                    trademark or proprietary notice. Any other use requires our
                    prior written consent.
                  </li>
                  <li>
                    <strong>Trademarks.</strong> Our marks and trade dress must
                    not be used in connection with any product or service that
                    is not ours, or in any way that may cause confusion, or
                    disparage or discredit us. Other trademarks on the Website
                    belong to their owners, who may not be affiliated with us.
                    Nothing in these Terms gives you any licence or right under
                    any copyright, trademark or other intellectual property.
                  </li>
                  <li>
                    <strong>Your Will.</strong> The Will you prepare with our
                    guidance is for your personal use. Once the engagement fee
                    is paid in full, you own the final Will. Our guidance
                    approach, templates, clause libraries, questionnaires and
                    know-how remain our property. You may not copy, resell or
                    redistribute our templates or work product, or use the Will
                    as a template for any other person, without our written
                    consent.
                  </li>
                </ul>
              </section>

              <section id="liability" className="legal-clause">
                <h2>17. Limitation of Liability</h2>
                <ul>
                  <li>
                    Except as expressly stated, and to the extent permitted by
                    law, we will not be liable to you or anyone else for
                    indirect, special, consequential or exemplary damages, or
                    for lost profits, business interruption, loss of data, delay
                    in operation or transmission, computer virus, or equipment
                    or network failure, arising from your use of the Website or
                    its contents or of any linked website.
                  </li>
                  <li>
                    Our services are provided with reasonable skill and care,
                    based on the information and instructions you give us. We
                    are not responsible for loss arising from inaccurate,
                    incomplete or misleading information, from your failure to
                    execute or attest the Will properly, from changes in law or
                    your circumstances after delivery, from a challenge to the
                    Will by third parties, or from assets or beneficiaries not
                    disclosed to us.
                  </li>
                  <li>
                    Subject to law, our total liability for any claim arising
                    from our services will not exceed the fees you paid us for
                    the service concerned.
                  </li>
                  <li>
                    Nothing in these Terms excludes liability that cannot be
                    excluded under law, including liability for fraud.
                  </li>
                </ul>
              </section>

              <section id="indemnification" className="legal-clause">
                <h2>18. Indemnification</h2>
                <p>
                  You agree, at your expense, to indemnify, defend and hold
                  harmless Family Will and its affiliates from any loss, damage
                  or liability, including reasonable legal fees, arising from
                  any third-party claim or allegation based on:
                </p>
                <ul>
                  <li>
                    information, content or data you submitted to us or through
                    the Website;
                  </li>
                  <li>
                    your use of the Website or our services in breach of these
                    Terms;
                  </li>
                  <li>
                    any violation of applicable law or of another person’s
                    rights, including misrepresentation and fraudulent conduct;
                    or
                  </li>
                  <li>
                    breach of your representations and warranties in these
                    Terms.
                  </li>
                </ul>
              </section>

              <section id="violations" className="legal-clause">
                <h2>19. Violations and Termination</h2>
                <p>
                  Your registration may be terminated, your account blocked, and
                  our services suspended or discontinued if you breach any of
                  these Terms. Termination does not affect rights and
                  obligations that have already arisen, including payment of
                  fees for work done.
                </p>
              </section>

              <section id="communications" className="legal-clause">
                <h2>20. User Communications</h2>
                <p>
                  By using the Website, you consent to receive communications
                  from us electronically, by email, WhatsApp, SMS, phone or by
                  notices on the Website. You agree that all agreements, notices
                  and disclosures we give you electronically satisfy any legal
                  requirement that they be in writing.
                </p>
              </section>

              <section id="governing-law" className="legal-clause">
                <h2>21. Governing Law and Resolution of Disputes</h2>
                <ul>
                  <li>
                    These Terms are governed by the laws of India, without
                    regard to conflict of law principles.
                  </li>
                  <li>
                    We will first try to resolve any dispute through good-faith
                    discussion. You should write to us at{" "}
                    <a href="mailto:info@familywill.in">info@familywill.in</a>{" "}
                    with details of your complaint, and we will respond within
                    30 days.
                  </li>
                  <li>
                    If a dispute cannot be resolved by discussion, it shall be
                    referred to arbitration by a sole arbitrator appointed by us
                    under the Arbitration and Conciliation Act, 1996, with the
                    seat and venue at Ernakulam, Kerala, and subject to that,
                    the courts at Ernakulam, Kerala will have exclusive
                    jurisdiction.
                  </li>
                  <li>
                    The Website is hosted and operated in India. Those who
                    access it from elsewhere do so on their own initiative and
                    are responsible for complying with their local laws. We may
                    limit the availability of the Website, in whole or in part,
                    to any person, area or jurisdiction at any time at our
                    discretion.
                  </li>
                </ul>
              </section>

              <section id="grievance" className="legal-clause">
                <h2>22. Grievance Officer</h2>
                <p>
                  In accordance with the Information Technology Act, 2000 and
                  the rules under it, and the Digital Personal Data Protection
                  Act, 2023, the name and contact details of our Grievance
                  Officer are:
                </p>
                <div className="legal-card">
                  <p>
                    <strong>Name:</strong> Abhirami. S
                  </p>
                  <p>
                    <strong>Email:</strong>{" "}
                    <a href="mailto:info@familywill.in">info@familywill.in</a>
                  </p>
                  <p>
                    <strong>Address:</strong> Second Floor, Imperial Amity, NH
                    Bypass, Chalikkavattom, Ernakulam, Kerala – 682019, India
                  </p>
                  <p>
                    <strong>Phone:</strong>{" "}
                    <a href="tel:+91780009153">+91 780009153</a>
                  </p>
                </div>
              </section>

              <section id="notices" className="legal-clause">
                <h2>23. Notices</h2>
                <p>
                  Except as expressly stated otherwise, legal notices will be
                  sent to the email address you gave us at registration or
                  engagement. Notice is deemed given 24 hours after the email is
                  sent, unless the sender is told the email address is invalid.
                  We may also give notice by post to the address you provided,
                  in which case notice is deemed given three days after posting.
                  Notices to us must be sent to registered office address and
                  email.
                </p>
              </section>

              <section id="severability" className="legal-clause">
                <h2>24. Severability and Waiver</h2>
                <p>
                  If any provision of these Terms is found to be invalid or
                  unenforceable, the rest will remain in full force. Our failure
                  to enforce any right or provision is not a waiver of it.
                </p>
              </section>

              <section id="entire-agreement" className="legal-clause">
                <h2>25. Entire Agreement</h2>
                <p>
                  These Terms, together with the Privacy Policy and any
                  engagement letter or proposal signed or accepted by you, form
                  the complete agreement between you and Family Will for the use
                  of the Website and our services. If there is a conflict
                  between these Terms and a signed engagement letter, the
                  engagement letter will prevail in respect of that engagement.
                </p>
              </section>

              <section id="contact-us" className="legal-clause">
                <h2>Contact Us</h2>
                <p>
                  For any comments, queries or requests, please contact us at:
                </p>
                <ul>
                  <li>
                    <strong>Entity Name:</strong> Waxseal Fintech Private
                    Limited
                  </li>
                  <li>
                    <strong>Registered Address:</strong> Second Floor, Imperial
                    Amity, NH Bypass, Chalikkavattom, Ernakulam, Kerala – 682019,
                    India, CIN: U74999KL2020PTC062730.
                  </li>
                  <li>
                    <strong>Website:</strong>{" "}
                    <a
                      href="https://www.familywill.in"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      www.familywill.in
                    </a>
                  </li>
                  <li>
                    <strong>Email:</strong>{" "}
                    <a href="mailto:info@familywill.in">info@familywill.in</a>
                  </li>
                  <li>
                    <strong>Contact:</strong>{" "}
                    <a href="tel:+91780009153">+91 780009153</a>
                  </li>
                </ul>
              </section>
            </article>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="f-grid">
            <div className="f-brand">
              <Link className="logo" href="/">
                <Image
                  src="/logo-light.png"
                  alt="FamilyWill"
                  width={140}
                  height={57}
                  unoptimized
                />
              </Link>
              <p>
                Lawyer-assisted Wills and succession help for ordinary Indian
                families. Part of the NexGrowth group of advisory brands.
              </p>
            </div>
            <div>
              <h4>Wills</h4>
              <ul>
                <li>
                  <Link href="/#offer">Single Will</Link>
                </li>
                <li>
                  <Link href="/#offer">Joint &amp; mirror Wills</Link>
                </li>
                <li>
                  <Link href="/#services">Will custody</Link>
                </li>
                <li>
                  <Link href="/#services">Will proofreading</Link>
                </li>
                <li>
                  <Link href="/#how">How it works</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4>Other services</h4>
              <ul>
                <li>
                  <Link href="/#services">Power of Attorney</Link>
                </li>
                <li>
                  <Link href="/#services">Legal consultation</Link>
                </li>
                <li>
                  <Link href="/#services">Gift Deed</Link>
                </li>
                <li>
                  <Link href="/#services">Living Will</Link>
                </li>
                <li>
                  <Link href="/#services">Family settlement deed</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li>
                  <Link href="/#check">Free succession tool</Link>
                </li>
                <li>
                  <Link href="/#about">About us</Link>
                </li>
                <li>
                  <Link href="/#faq">FAQs</Link>
                </li>
                <li>
                  <Link href="/#start">Contact us</Link>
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
    </>
  );
}
