import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import Reveal from "@/components/Reveal";
import styles from "./page.module.css";

const PAGE_URL = "https://drsameerakota.com/female-proctologist-in-hyderabad";
const PAGE_TITLE = "Female Proctologist in Hyderabad | Dr. Sameera Kota";
const PAGE_DESCRIPTION =
  "Consult Dr. Sameera Kota, a female proctologist in Hyderabad, for piles, fissures, fistulas and abscesses. Private, respectful care in Kothapet, LB Nagar.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://drsameerakota.com/dr-sameera-kota.jpg",
        width: 1875,
        height: 2000,
        alt: "Dr. Sameera Kota",
      },
    ],
  },
};

const SIGNS = [
  "A sharp or burning pain when passing stools",
  "Itching around the anus that keeps coming back",
  "A lump near the anal opening",
  "Pain that makes sitting difficult",
  "A feeling that you still need to pass stools after using the toilet",
];

const CONDITIONS = [
  {
    title: "Piles (Haemorrhoids)",
    desc: "Piles are swellings inside or around the anus that contain enlarged blood vessels. You might notice bright red blood after passing stools or feel a lump when you wash.",
  },
  {
    title: "Anal Fissures",
    desc: "A fissure is a small tear in the lining of the anal canal. Passing a hard stool can cause sharp pain, followed by burning that lasts for hours.",
  },
  {
    title: "Anal Fistulas",
    desc: "A fistula is a narrow tunnel between the anal canal and the skin near the anus. It often develops after an infection. Swelling or discharge can keep returning in the same spot.",
  },
  {
    title: "Perianal Abscess",
    desc: "An abscess is a pocket of pus near the anus. The pain often feels constant and throbbing. You might also notice swelling, tenderness or fever.",
  },
];

const VISIT_STEPS = [
  {
    title: "Your First Consultation",
    paragraphs: [
      "Dr. Sameera Kota asks about changes in your bowel habits, previous treatment and any concerns you have about the examination.",
    ],
  },
  {
    title: "Clinical Examination",
    paragraphs: [
      "Before examining you, the doctor explains each step and asks for your consent. You can request a medical assistant and pause the examination whenever needed.",
    ],
  },
  {
    title: "Discussing Your Results",
    paragraphs: [
      "Once you understand the findings, you can discuss which treatment to try first, when to return and what to do if symptoms continue.",
    ],
  },
];

const TREATMENTS = [
  {
    title: "Everyday Changes",
    desc: "Adding fruit, vegetables, dal and whole grains to your meals can increase your fibre intake. Drinking enough water also helps keep stools soft and easier to pass.",
    icon: (
      <>
        <path d="M5 19c0-8 5-13.5 14.5-14C20 14.5 14.5 19.5 7 18" />
        <path d="M5 19c2-4.5 5-7.5 9-9.5" />
      </>
    ),
  },
  {
    title: "Medicines",
    desc: "If constipation makes bowel movements painful, your doctor can suggest medicine to soften your stools. Some creams can also ease itching and soreness for a short time.",
    icon: (
      <>
        <rect x="2.5" y="8" width="19" height="8" rx="4" transform="rotate(-45 12 12)" />
        <path d="m9.2 9.2 5.6 5.6" />
      </>
    ),
  },
  {
    title: "Treatment Without Surgery",
    desc: "For some internal piles, a doctor can place a small rubber band around the base to cut off the blood supply. Another option is an injection that shrinks the piles.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="4.5" />
      </>
    ),
  },
];

const SURGERIES = [
  {
    title: "Piles surgery",
    desc: "can remove large piles that continue to bleed or cause discomfort.",
  },
  {
    title: "Fissure surgery",
    desc: "can help a persistent tear heal when medicines haven’t worked.",
  },
  {
    title: "Fistula surgery",
    desc: "aims to treat the tunnel while protecting the muscles that control bowel movements.",
  },
  {
    title: "Abscess drainage",
    desc: "releases trapped pus to treat the infection and ease pressure.",
  },
];

const EXPERIENCE = [
  {
    years: "15",
    title: "Years of Clinical Experience",
    desc: "Diagnosis and management of general surgical conditions.",
  },
  {
    years: "10",
    title: "Years of Specialist Experience",
    desc: "Expertise in general surgery and anorectal care.",
  },
];

const VALUES = [
  { title: "Patient Privacy", desc: "Respectful consultations and examinations." },
  { title: "Personalised Treatment", desc: "Care based on your symptoms and medical history." },
  {
    title: "Clear Medical Guidance",
    desc: "Simple explanations of treatment options and recovery.",
  },
  { title: "Surgical Care", desc: "Guidance before surgery and throughout recovery." },
];

const FAQS = [
  {
    q: "When should I see a proctologist?",
    a: "Arrange a consultation if you notice rectal bleeding, recurring pain, persistent itching or a lump near the anus, even if the symptoms come and go.",
  },
  {
    q: "How can I tell whether I have piles or a fissure?",
    a: "A fissure often causes sharp pain followed by burning. Internal piles can bleed without causing pain. An examination can help your doctor tell the difference.",
  },
  {
    q: "Will a rectal examination hurt?",
    a: "Most people feel some pressure or mild discomfort. If you have a painful fissure, tell your doctor before the examination and ask to pause whenever needed.",
  },
  {
    q: "Can I treat piles without surgery?",
    a: "Yes. More fibre, enough water and less straining often ease symptoms. If bleeding continues, your doctor can discuss other options, including rubber band ligation for internal piles.",
  },
  {
    q: "Can I see a proctologist during my period?",
    a: "Yes, you can usually keep your appointment. Let your doctor know if you’re unsure whether the blood you noticed came from your period or your rectum.",
  },
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  url: PAGE_URL,
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function FemaleProctologistPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <Header />

      <main id="top" className={styles.page}>
        <section className={`hero ${styles.hero}`}>
          <div className="container">
            <div className="hero-copy">
              <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Proctology</span>
              </nav>
              <h1>
                Female Proctologist in Hyderabad{" "}
                <em>for Compassionate and Personalised Care</em>
              </h1>
              <p className={`hero-lede ${styles.heroLede}`}>
                Noticing blood after a bowel movement can be worrying, especially when
                there is no pain or discomfort. It&rsquo;s natural to wonder what could be
                causing it. For women who feel more comfortable discussing these concerns
                with a female doctor, Dr. Sameera Kota, a female proctologist in Hyderabad,
                takes the time to understand their symptoms and explain the available
                treatment options.
              </p>
              <div className={`hero-actions ${styles.heroActions}`}>
                <a href="#contact" className="btn btn-primary">Book an Appointment</a>
                <a href="tel:+918125205698" className="btn btn-outline">+91 81252 05698</a>
              </div>
            </div>
            <div className={`hero-media ${styles.heroMedia}`}>
              <div className="hero-media-frame">
                <Image
                  src="/dr-sameera-kota.jpg"
                  alt="Dr. Sameera Kota, smiling, in a white coat at her consulting desk"
                  width={1875}
                  height={2000}
                  preload
                  sizes="(max-width: 960px) 100vw, 480px"
                />
              </div>
              <div className={`hero-badge ${styles.heroBadge}`}>
                <span className="eyebrow">Credentials</span>
                <strong>MBBS, MS &ndash; General Surgery</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-tint">
          <div className="container about-grid">
            <Reveal>
              <h2>Understanding Proctology and Women&rsquo;s Anorectal Health</h2>
              <div className="rule" />
            </Reveal>
            <Reveal delay={0.1}>
              <p className={styles.lead}>
                Proctology focuses on diagnosing and treating conditions affecting the anus,
                rectum and surrounding tissues, including piles, anal fissures, fistulas and
                perianal abscesses.
              </p>
              <p className={styles.text}>
                Hormonal changes, constipation, pregnancy and increased pelvic pressure during
                childbirth can contribute to anorectal problems in women. Symptoms such as
                pain, bleeding and swelling can interfere with everyday activities.
              </p>
              <p className={styles.text}>
                Consulting a female doctor can make discussing sensitive concerns more
                comfortable. Early medical evaluation can identify the underlying cause and
                guide appropriate treatment.
              </p>
            </Reveal>
          </div>
        </section>

        <section>
          <div className="container">
            <div className={styles.split}>
              <Reveal>
                <h2>When to Consult a Female Piles Doctor</h2>
                <div className="rule" />
                <p className={`${styles.text} ${styles.afterRule}`}>
                  Noticing blood after passing stools can be worrying, even when there is no
                  pain. A female piles doctor can examine the affected area and help determine
                  whether piles or another condition is causing it.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className={styles.listIntro}>
                  It&rsquo;s also worth making an appointment if you notice any of these
                  changes.
                </p>
                <ul className={styles.signs}>
                  {SIGNS.map((sign) => (
                    <li key={sign}>
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                      {sign}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal>
              <div className={styles.urgent}>
                <div className={styles.urgentHead}>
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M12 4 2.8 19.5h18.4L12 4Z" strokeLinejoin="round" />
                    <path d="M12 10v4.5M12 16.8v.2" strokeLinecap="round" />
                  </svg>
                  <h3>When to seek urgent medical care</h3>
                </div>
                <p>
                  Seek urgent medical attention for pus around the anus or severe anal pain
                  with fever or chills.
                </p>
                <p>
                  Go to the nearest emergency department if bleeding is heavy, won&rsquo;t
                  stop or includes large blood clots.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-tint">
          <div className={`container ${styles.split}`}>
            <Reveal className={styles.sticky}>
              <h2>Common Conditions Treated at a Female Proctology Clinic</h2>
              <div className="rule" />
              <p className={`${styles.text} ${styles.afterRule}`}>
                At a female proctology clinic, details such as when the pain starts and how
                long it lasts can help your doctor tell these conditions apart.
              </p>
            </Reveal>
            <div className={styles.conditions}>
              {CONDITIONS.map((item) => (
                <Reveal key={item.title}>
                  <article className={styles.condition}>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className={styles.split}>
              <Reveal>
                <h2>How a Female Proctologist Specialist Evaluates Your Symptoms</h2>
                <div className="rule" />
              </Reveal>
              <Reveal delay={0.1}>
                <p className={styles.text}>
                  If you&rsquo;re unsure how to describe the problem, start with what
                  you&rsquo;ve noticed. Telling a female proctologist specialist that the
                  pain continues long after you leave the toilet gives her a useful clue.
                </p>
                <p className={styles.text}>
                  Before visiting a female proctologist in Hyderabad, make a note of when
                  your symptoms began and any medicines you take.
                </p>
              </Reveal>
            </div>
            <ol className={styles.steps}>
              {VISIT_STEPS.map((step, i) => (
                <li key={step.title}>
                  <Reveal delay={i * 0.1}>
                    <span className={styles.stepNum} aria-hidden="true">{i + 1}</span>
                    <h3>{step.title}</h3>
                    {step.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-tint">
          <div className="container">
            <Reveal className={styles.wideHead}>
              <h2>Treatment Options Recommended by a Female Doctor for Hemorrhoids</h2>
              <div className="rule" />
              <p className={`${styles.text} ${styles.afterRule}`}>
                Many people with piles find relief without surgery. A female doctor for
                hemorrhoids considers where the piles are, how often they bleed and whether
                they come out during bowel movements.
              </p>
            </Reveal>
            <div className={styles.treatments}>
              {TREATMENTS.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.08}>
                  <article className={styles.treatment}>
                    <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
                      {item.icon}
                    </svg>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.surgery}>
          <div className={`container ${styles.split}`}>
            <Reveal>
              <h2>When to Discuss Surgery with a Lady Proctologist Surgeon</h2>
              <div className="rule" />
              <p className={styles.afterRule}>
                If pain or bleeding continues despite treatment, a lady proctologist surgeon
                can explain whether surgery could help and how recovery could affect your
                daily routine.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className={styles.surgeryIntro}>
                Dr. Sameera Kota explains how each procedure addresses a specific problem.
              </p>
              <ul className={styles.surgeries}>
                {SURGERIES.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong> {item.desc}
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`btn btn-gold ${styles.surgeryCta}`}>
                Discuss Your Treatment Options
              </a>
            </Reveal>
          </div>
        </section>

        <section>
          <div className="container">
            <Reveal className={styles.pregnancy}>
              <h2>Proctology Care During Pregnancy and After Childbirth</h2>
              <div className="rule" />
              <p className={styles.lead}>
                Pregnancy puts extra pressure on the veins around the rectum. Constipation
                can make passing stools harder, especially when you&rsquo;re already sore
                after delivery.
              </p>
              <p className={styles.text}>
                A female proctologist in Hyderabad can discuss ways to ease discomfort during
                pregnancy or while breastfeeding.{" "}
                <strong>
                  Check with your doctor before using any cream or medicine during
                  pregnancy.
                </strong>
              </p>
            </Reveal>
          </div>
        </section>

        <section className="bg-tint">
          <div className="container">
            <Reveal className={styles.wideHead}>
              <h2>
                Why Choose <span className={styles.nowrap}>Dr. Sameera Kota</span> for
                Proctology Care
              </h2>
              <div className="rule" />
              <p className={`${styles.text} ${styles.afterRule}`}>
                From consultation to recovery, the focus is on your comfort, privacy and
                individual healthcare needs.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className={styles.why}>
                <div className={styles.whyYears}>
                  {EXPERIENCE.map((item) => (
                    <div key={item.title}>
                      <h3>
                        <span className={styles.years}>
                          {item.years}
                          <span className={styles.plus}>+</span>
                        </span>{" "}
                        {item.title}
                      </h3>
                      <p>{item.desc}</p>
                    </div>
                  ))}
                </div>
                <div className={styles.whyValues}>
                  {VALUES.map((item) => (
                    <div key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="contact">
          <div className={`container ${styles.visit}`}>
            <Reveal>
              <h2>Searching for &ldquo;Women Proctologist Near Me&rdquo; in Hyderabad</h2>
              <div className="rule" />
              <p className={`${styles.text} ${styles.afterRule}`}>
                Discussing anorectal concerns requires a doctor who understands your needs and
                respects your privacy. If you are searching for &ldquo;women proctologist near
                me,&rdquo; Dr. Sameera Kota provides personalised consultations for piles,
                fissures, fistulas and other anorectal conditions.
              </p>
              <p className={styles.text}>
                Located at Road No. 3, SRK Puram, Kothapet, L.B. Nagar, Hyderabad, the clinic
                provides a comfortable environment for discussing sensitive symptoms,
                understanding your condition and receiving appropriate medical guidance.
              </p>
              <div className={styles.visitActions}>
                <a href="tel:+918125205698" className="btn btn-primary">Schedule Your Consultation</a>
                <a
                  href="https://wa.me/918125205698"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  WhatsApp
                </a>
              </div>
              <dl className={styles.visitFacts}>
                <div>
                  <dt>Phone</dt>
                  <dd><a href="tel:+918125205698">+91 81252 05698</a></dd>
                </div>
                <div>
                  <dt>Clinic hours</dt>
                  <dd>10:00 AM &ndash; 8:00 PM</dd>
                </div>
                <div>
                  <dt>Directions</dt>
                  <dd>
                    <a
                      href="https://maps.app.goo.gl/kCEQNU6BxG7TM28ZA"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open in Google Maps
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>
            <Reveal delay={0.1}>
              <div className={`map-embed ${styles.map}`}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d237.99472270939648!2d78.54969840763663!3d17.367795569643764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99b90aa79225%3A0xbf75281984cb373b!2sDr.%20Sameera%20Kota!5e0!3m2!1sen!2sin!4v1790184025994!5m2!1sen!2sin"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="Clinic location map"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-tint">
          <div className={`container ${styles.faqGrid}`}>
            <Reveal className={styles.sticky}>
              <h2>Frequently Asked Questions</h2>
              <div className="rule" />
            </Reveal>
            <Reveal delay={0.1}>
              <div className={styles.faqs}>
                {FAQS.map(({ q, a }, i) => (
                  <details key={q} open={i === 0}>
                    <summary>
                      <h3>{q}</h3>
                      <span className={styles.faqIcon} aria-hidden="true" />
                    </summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="cta">
          <div className="container">
            <Reveal className={styles.closing}>
              <h2>Consult a Female Proctologist in Hyderabad</h2>
              <p className="cta-lede">
                Persistent pain, bleeding or discomfort can affect your everyday routine. A
                consultation gives you the opportunity to discuss your concerns comfortably,
                understand your condition and receive appropriate medical guidance for the
                next steps in your treatment.
              </p>
              <a href="tel:+918125205698" className="btn btn-gold">Book Your Appointment</a>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingContact />
    </>
  );
}
