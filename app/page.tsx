import styles from "./page.module.css";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Stack } from "@/components/layout/Stack";

export default function VentureInfrastructure() {
  return (
    <div className={styles.wrapper}>
      {/* 1. HERO */}
      <Section isHero>
        <Container>
          <div className={styles.heroContent}>
            <span className={`${styles.subline} fade-in delay-100`}>TAL Venture Infrastructure</span>
            <Stack gap="space-6" align="center">
              <h1 className={`${styles.heroHeadline} fade-in-up delay-200`}>
                STRUCTURE<br />
                BEFORE SCALE.
              </h1>
              <p className={`${styles.supportingCopy} fade-in delay-300`}>
                We design and implement the structural, digital, and narrative systems early-stage ventures need before growth magnifies chaos.
              </p>
              <div className={`${styles.ctaGroup} fade-in delay-400`}>
                <Link href="#infra-diagnostic" className={styles.ctaPrimary}>
                  Book Infrastructure Diagnostic
                </Link>
                <Link href="#our-model" className={styles.ctaSecondary}>
                  Explore Our Model
                </Link>
              </div>
            </Stack>
          </div>
        </Container>
      </Section>

      {/* 2. PROBLEM SECTION */}
      <Section id="problem">
        <Container>
          <span className={styles.sectionNumber}>01</span>
          <div className={styles.sectionContent}>
            <div className={styles.problemGrid}>
              <Stack gap="space-4" className={styles.problemLeft}>
                <h2 className={styles.sectionHeadline}>Most Early-Stage Ventures Scale Activity Before Structure.</h2>
                <p className={styles.problemExpandedCopy}>
                  Scaling a venture on a fragile foundation doesn&apos;t lead to exponential growth—it leads to exponential inefficiency. Every new hire, new channel, and new feature compounds the chaos.
                </p>
                <div className={styles.problemCallout}>
                  &quot;Growth amplifies weaknesses. Structure prevents collapse.&quot;
                </div>
              </Stack>
              <Stack gap="space-5" justify="center" className={styles.problemRight}>
                <ul className={styles.problemList}>
                  <li>Hiring without role clarity</li>
                  <li>Visibility without positioning</li>
                  <li>Automation without defined process</li>
                  <li>Growth without governance</li>
                </ul>
                <p className={styles.problemClosing}>Infrastructure precedes sustainable scale.</p>
              </Stack>
            </div>
          </div>
        </Container>
      </Section>

      {/* NEW: WHY INFRASTRUCTURE MATTERS */}
      <Section id="why-it-matters">
        <Container>
          <span className={styles.sectionNumber}>02</span>
          <div className={styles.sectionContent}>
            <div className={styles.whyGrid}>
              <div className={styles.whyLeft}>
                <h2 className={styles.sectionHeadline}>Why Infrastructure Matters Before Growth</h2>
              </div>
              <Stack gap="space-6" className={styles.whyRight}>
                <Stack gap="space-3" className={styles.whyItem}>
                  <h4>Scale multiplies inefficiency.</h4>
                  <p>Without clean operations, pouring capital into growth just burns resources faster.</p>
                </Stack>
                <Stack gap="space-3" className={styles.whyItem}>
                  <h4>Delegation requires documentation.</h4>
                  <p>Founders cannot extract themselves from the daily grind without mapped, repeatable processes.</p>
                </Stack>
                <Stack gap="space-3" className={styles.whyItem}>
                  <h4>Hiring requires role clarity.</h4>
                  <p>Adding headcount without a precise structural map leads to cross-functional collision and bloated payroll.</p>
                </Stack>
              </Stack>
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. WHAT WE BUILD */}
      <Section id="our-model">
        <Container>
          <span className={styles.sectionNumber}>03</span>
          <div className={styles.sectionContent}>
            <Stack gap="space-9" className={styles.architecturalLayers}>

              <div className={styles.archBlock}>
                <Stack gap="space-3" className={styles.archBlockHeader}>
                  <h3 className={styles.archTitle}>Structural Infrastructure</h3>
                  <p className={styles.archDesc}>The internal architecture of accountability. We map the venture so the founder can delegate without losing control.</p>
                </Stack>
                <Stack gap="space-5" className={styles.archBlockBody}>
                  <ul className={styles.archList}>
                    <li>Org mapping</li>
                    <li>Role clarity</li>
                    <li>Hiring roadmap</li>
                    <li>KPIs</li>
                    <li>Process documentation</li>
                  </ul>
                  <div className={styles.archPurpose}>Purpose: Remove operational friction.</div>
                </Stack>
              </div>

              <div className={styles.archBlock}>
                <Stack gap="space-3" className={styles.archBlockHeader}>
                  <h3 className={styles.archTitle}>Digital Infrastructure</h3>
                  <p className={styles.archDesc}>The technological nervous system. We connect, automate, and centralize the tools required to track and execute growth.</p>
                </Stack>
                <Stack gap="space-5" className={styles.archBlockBody}>
                  <ul className={styles.archList}>
                    <li>Positioning-led website</li>
                    <li>CRM systems</li>
                    <li>Automation pipelines</li>
                    <li>Analytics architecture</li>
                  </ul>
                  <div className={styles.archPurpose}>Purpose: Enable scalable momentum.</div>
                </Stack>
              </div>

              <div className={styles.archBlock}>
                <Stack gap="space-3" className={styles.archBlockHeader}>
                  <h3 className={styles.archTitle}>Narrative Infrastructure</h3>
                  <p className={styles.archDesc}>The market-facing logic. We lock in the positioning strategy before spending a single dollar on visibility.</p>
                </Stack>
                <Stack gap="space-5" className={styles.archBlockBody}>
                  <ul className={styles.archList}>
                    <li>Founder positioning</li>
                    <li>LinkedIn authority</li>
                    <li>Messaging architecture</li>
                    <li>Content framework</li>
                  </ul>
                  <div className={styles.archPurpose}>Purpose: Drive premium perception.</div>
                </Stack>
              </div>

            </Stack>
          </div>
        </Container>
      </Section>

      {/* 4. HOW WE WORK */}
      <Section>
        <Container>
          <span className={styles.sectionNumber}>04</span>
          <div className={styles.sectionContent}>
            <div className={styles.protocolGrid}>
              <div className={styles.protocolLeft}>
                <h2 className={styles.sectionHeadline}>How We Work</h2>
              </div>
              <Stack gap="space-6" className={styles.protocolRight}>
                <ul className={styles.timelineList}>
                  <li><span className={styles.stepNum}>01</span> Diagnostic</li>
                  <li><span className={styles.stepNum}>02</span> Blueprint</li>
                  <li><span className={styles.stepNum}>03</span> Sprints</li>
                  <li><span className={styles.stepNum}>04</span> Documentation</li>
                  <li><span className={styles.stepNum}>05</span> Governance</li>
                </ul>
                <div className={styles.protocolFooter}>
                  No ad-hoc execution.<br />
                  No reactive task lists.<br />
                  No random marketing.
                </div>
              </Stack>
            </div>
          </div>
        </Container>
      </Section>

      {/* PHILOSOPHY MICRO-SECTION */}
      <Section noBorder className={styles.philosophySection}>
        <Container narrow>
          <Stack gap="space-7" align="center">
            <h2 className={styles.philosophyHeadline}>Our Philosophy</h2>
            <Stack gap="space-4" align="center" className={styles.philosophyStatements}>
              <div className={styles.philStmt}>Structure before speed.</div>
              <div className={styles.philStmt}>Systems before scale.</div>
              <div className={styles.philStmt}>Clarity before visibility.</div>
              <div className={styles.philStmt}>Discipline before expansion.</div>
            </Stack>
          </Stack>
        </Container>
      </Section>

      {/* 5. IDEAL CLIENT */}
      <Section>
        <Container narrow>
          <Stack gap="space-5" align="center" className={styles.idealClientGrid}>
            <Stack gap="space-3" align="center">
              <h2 className={styles.clientHeadline}>Founder-led ventures (0–30 people)</h2>
              <h2 className={styles.clientHeadline}>Teams experiencing structural strain</h2>
              <h2 className={styles.clientHeadline}>Founders serious about discipline</h2>
            </Stack>
            <p className={styles.clientMuted}>This is not a low-cost marketing service.</p>
          </Stack>
        </Container>
      </Section>

      {/* 6. FINAL CTA */}
      <Section id="infra-diagnostic" noBorder>
        <Container narrow>
          <Stack gap="space-7" className={styles.formWrapper}>
            <h2 className={styles.finalCtaHeadline}>Ready to Build Before You Scale?</h2>
            <form className={styles.minimalForm} action="mailto:founder@theaddalabs.com" method="post" encType="text/plain">
              <Stack gap="space-3">
                <div className={styles.formGroup}>
                  <input type="text" name="name" className={styles.formInput} placeholder="Name" required />
                </div>
                <div className={styles.formGroup}>
                  <input type="text" name="company" className={styles.formInput} placeholder="Company" required />
                </div>
                <div className={styles.formGroup}>
                  <input type="text" name="stage" className={styles.formInput} placeholder="Stage" required />
                </div>
                <div className={styles.formGroup}>
                  <input type="text" name="teamSize" className={styles.formInput} placeholder="Team Size" required />
                </div>
                <div className={styles.formGroup}>
                  <input type="url" name="website" className={styles.formInput} placeholder="Website" />
                </div>
                <div className={styles.formGroup}>
                  <input type="text" name="challenge" className={styles.formInput} placeholder="Primary Structural Challenge" required />
                </div>
                <button type="submit" className={styles.submitBtn}>
                  Submit
                </button>
              </Stack>
            </form>
          </Stack>
        </Container>
      </Section>
    </div>
  );
}
