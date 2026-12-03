import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { ClaimStrideHero } from "@/components/sections/claimstride/claimstride-hero";
import { SITE_URL, V7_CTA } from "@/lib/content";
import { instrument } from "@/components/sections/claimstride/font";
import s from "@/components/sections/claimstride/claimstride.module.css";

/**
 * ClaimStride, the short page (3 Dec 2026, Alec: half the length, less going on, its own look instead
 * of the homepage's sections, a quiet blue backdrop, the pilot price on the page).
 * Before that: rebuilt 2026-11-08 from the portfolio makeover of the same day.
 * The page is Syntegrity's (header, footer, type, buttons, the services switcher);
 * the product frames wear ClaimStride's own look. Every number traces to
 * context/portfolio.md §4 in the vault; the build copy is the portfolio's
 * (artifacts/scrollcraft/builds/alec-portfolio/cases.yaml, claimstride).
 */

const TITLE = "ClaimStride";
const DESCRIPTION =
  "ClaimStride checks each unpaid claim with its insurer and writes the next step, nearest timely filing deadline first. Claims software for eye care and dental practices, by Syntegrity.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/claimstride` },
  openGraph: { title: `${TITLE} by Syntegrity`, description: DESCRIPTION, url: `${SITE_URL}/claimstride` },
  twitter: { title: `${TITLE} by Syntegrity`, description: DESCRIPTION },
};

/* Real use at Wichita Family Vision (context/portfolio.md, build 4). Named with Dr. Stephens's OK. */
const REAL = [
  { n: "1,140 claims", l: "read from her own aging report, with every total adding up" },
  { n: "97 claims", l: "answered by their insurers in about 2 minutes, on her first live run" },
];

/* How it works, in four plain steps (never a group of three: Alec, 3 Dec 2026). */
const STEPS = [
  { n: "1", k: "We pull your aging report", v: "From the EHR you already use. Nothing to install, and no vendor integration to wait for." },
  { n: "2", k: "We ask the insurers", v: "Unpaid claims go to their insurers through Stedi. No electronic answer means a call, never a guess." },
  { n: "3", k: "We read the payment files", v: "ERAs and scanned EOBs are read too, so a denial shows its codes in plain words." },
  { n: "4", k: "Your billing specialist gets one list", v: "Every claim with its status and its next step, nearest filing deadline first." },
];

/* Pilot price (Alec, 3 Dec 2026; terms locked 2 Dec, brainstorms/2026-12-02-sara-referral-partnership.md). */
const PRICE = [
  { n: "$2,500", u: "to set up" },
  { n: "$399", u: "a month" },
];

const TRUST = ["A Stedi Platform Partner", "A private server under a signed BAA"];

/* Backdrop versions for Alec to pick from: ?bg=contour (default), ?bg=skyline, ?bg=both. */
type Bg = "contour" | "skyline" | "both";

function Lockup() {
  return (
    <span className={`${s.lockup} ${instrument.className}`}>
      <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M46 15 A20 20 0 1 0 34 52" fill="none" stroke="#0E7FA8" strokeWidth="9" strokeLinecap="round" />
        <path d="M34 52 L58 18" fill="none" stroke="#1FB57A" strokeWidth="9" strokeLinecap="round" />
      </svg>
      <span className={s.lockupName}>ClaimStride</span>
      <span className={s.lockupBy}>by Syntegrity</span>
    </span>
  );
}

export default async function ClaimStridePage({ searchParams }: { searchParams: Promise<{ bg?: string }> }) {
  const q = (await searchParams).bg;
  const bg: Bg = q === "skyline" || q === "both" ? q : "contour";
  return (
    <div className={`${s.page} ${s.short}`}>
      <div className={s.backdrop} aria-hidden="true">
        {bg !== "skyline" && <span className={s.contourTop} />}
        {bg !== "skyline" && <span className={s.contourLow} />}
        {bg !== "contour" && <span className={s.skyline} />}
      </div>

      <section className={`v7-hero ${s.hero}`} style={{ position: "relative", isolation: "isolate" }}>
        <div className="v7-hero-copy">
          <Lockup />
          <h1 className={`${s.h1} ${instrument.className}`}>
            Every unpaid claim, <span className={s.accent}>with its next step</span>.
          </h1>
          <p className={s.lede}>
            ClaimStride pulls your aging report from the EHR you already use, asks the insurers where each claim
            stands, and gives your billing specialist one list to work from.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href={V7_CTA.href} external>
              Reserve a spot
            </ButtonLink>
            <ButtonLink href="#pilot" variant="ghost">
              See the pilot
            </ButtonLink>
          </div>
          <p className={s.spots}>
            <span className={s.hl}>Limited spots</span> in the pilot, open now.
          </p>
        </div>
        <div className="v7-hero-window">
          <ClaimStrideHero />
        </div>
      </section>

      <section className={s.band}>
        <AnimateOnScroll className={s.proof}>
          <figure className={s.proofQ}>
            <blockquote className={instrument.className}>
              &ldquo;It really truly gives you everything that you would need at a quick glance.&rdquo;
            </blockquote>
            <figcaption>The billing specialist at Wichita Family Vision, an eye clinic in Kansas</figcaption>
          </figure>
          <div className={s.proofN}>
            {REAL.map((r) => (
              <div key={r.n}>
                <p className={`${s.proofBig} ${instrument.className}`}>{r.n}</p>
                <p className={s.proofL}>{r.l}</p>
              </div>
            ))}
          </div>
        </AnimateOnScroll>
      </section>

      <section id="how" className={`${s.band} scroll-mt-28`}>
        <h2 className={`${s.h2} ${instrument.className}`}>How it works</h2>
        <ol className={s.steps}>
          {STEPS.map((st, i) => (
            <AnimateOnScroll key={st.n} delay={i * 80}>
              <li className={s.step}>
                <span className={`${s.stepNum} ${instrument.className}`} aria-hidden="true">{st.n}</span>
                <p className={`${s.stepK} ${instrument.className}`}>{st.k}</p>
                <p className={s.stepV}>{st.v}</p>
              </li>
            </AnimateOnScroll>
          ))}
        </ol>
      </section>

      <section id="pilot" className={`${s.band} scroll-mt-28`}>
        <AnimateOnScroll className={s.pilot}>
          <div>
            <h2 className={`${s.h2} ${instrument.className}`}>The pilot is open, and spots are limited.</h2>
            <p className={s.pilotT}>
              We set ClaimStride up with you on your own reports, and what your billing specialist tells us shapes
              what we build next. We are keeping the group small, so each practice gets our full attention.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href={V7_CTA.href} external>
                Reserve a spot
              </ButtonLink>
              <p className={s.pilotNote}>
                <span className={s.hl}>Limited spots.</span> It starts with a free 30-minute call.
              </p>
            </div>
          </div>
          <div className={s.priceCard}>
            {PRICE.map((p) => (
              <p key={p.n} className={`${s.priceRow} ${instrument.className}`}>
                {p.n} <span>{p.u}</span>
              </p>
            ))}
            <p className={s.priceFine}>300 insurer lookups a month are included, and more are 35 cents each. Month to month after setup.</p>
          </div>
        </AnimateOnScroll>
        <ul className={s.trust}>
          {TRUST.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
