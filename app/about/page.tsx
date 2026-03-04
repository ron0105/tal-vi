import styles from "./page.module.css";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Stack } from "@/components/layout/Stack";

export default function About() {
    return (
        <div className={styles.wrapper}>
            {/* HERO / INTRO */}
            <Section isHero>
                <Container>
                    <Stack gap="space-5">
                        <span className={`${styles.subline} fade-in delay-100`}>TAL-VI About</span>
                        <Stack gap="space-4">
                            <h1 className={`${styles.heroHeadline} fade-in-up delay-200`}>
                                ARCHITECTING<br />
                                INTERNAL RESILIENCE.
                            </h1>
                            <p className={`${styles.supportingCopy} fade-in delay-300`}>
                                Our mission is to eliminate the friction of growth. We believe that scale is a liability without structure.
                            </p>
                        </Stack>
                    </Stack>
                </Container>
            </Section>

            {/* SECTION 1: What Is TAL Venture Infrastructure? */}
            <Section>
                <Container>
                    <span className={styles.sectionNumber}>01</span>
                    <div className={styles.sectionContent}>
                        <div className={styles.contentGrid}>
                            <div className={styles.leftCol}>
                                <h2 className={styles.sectionHeadline}>The Execution Division</h2>
                            </div>
                            <Stack gap="space-4" className={styles.rightCol}>
                                <p className={styles.paragraph}>
                                    TAL Venture Infrastructure is the execution and operational division of The Adda Labs. While the core lab incubates and validates ideas, this division exists to build the functional backbone required to scale them.
                                </p>
                                <p className={styles.paragraph}>
                                    We bridge the gap between abstract validation and rigid operational build. Too many brilliant ideas fail not because the market rejected them, but because the internal systems broke under the weight of execution.
                                </p>
                            </Stack>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* SECTION 2: The Structural Gap */}
            <Section>
                <Container>
                    <span className={styles.sectionNumber}>02</span>
                    <div className={styles.sectionContent}>
                        <div className={styles.contentGrid}>
                            <div className={styles.leftCol}>
                                <h2 className={styles.sectionHeadline}>The Structural Gap</h2>
                            </div>
                            <Stack gap="space-5" className={styles.rightCol}>
                                <h3 className={styles.subsectionHeadline}>Why Early Ventures Fail at Execution</h3>
                                <ul className={styles.analyticalList}>
                                    <li>
                                        <strong>The Founder Bottleneck:</strong> The venture depends entirely on the founder&apos;s immediate presence because authority has not been formally distributed.
                                    </li>
                                    <li>
                                        <strong>Informal Decision Systems:</strong> Growth relies on verbal agreements and implicit knowledge rather than documented logic.
                                    </li>
                                    <li>
                                        <strong>Undefined Authority:</strong> Teams execute loosely, overlapping responsibilities and creating friction.
                                    </li>
                                    <li>
                                        <strong>Reactive Hiring:</strong> Headcount is added to solve immediate pain, not to fulfill a carefully designed organizational map.
                                    </li>
                                </ul>
                            </Stack>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* SECTION 3: Our Approach to System Design */}
            <Section>
                <Container>
                    <span className={styles.sectionNumber}>03</span>
                    <div className={styles.sectionContent}>
                        <div className={styles.contentGrid}>
                            <Stack gap="space-5" className={styles.leftCol}>
                                <h2 className={styles.sectionHeadline}>Designing Operating Clarity</h2>
                                <div className={styles.callout}>
                                    &quot;We do not deliver deliverables. We design operating clarity.&quot;
                                </div>
                            </Stack>
                            <div className={styles.rightCol}>
                                <div className={styles.approachBlocks}>
                                    <Stack gap="space-3" className={styles.approachBlock}>
                                        <h4>Diagnose Before Building</h4>
                                        <p>Avoid executing out of panic. We audit the fractures in your current system before proposing a single solution.</p>
                                    </Stack>
                                    <Stack gap="space-3" className={styles.approachBlock}>
                                        <h4>Structure Before Marketing</h4>
                                        <p>Marketing a broken unscalable system merely accelerates failure. We secure the foundation first.</p>
                                    </Stack>
                                    <Stack gap="space-3" className={styles.approachBlock}>
                                        <h4>Design Before Automation</h4>
                                        <p>Automating a bad process just means you fail faster. We correct the process, then automate the execution.</p>
                                    </Stack>
                                    <Stack gap="space-3" className={styles.approachBlock}>
                                        <h4>Documentation Before Delegation</h4>
                                        <p>You cannot delegate what you have not defined. We build the manuals that allow founders to step back.</p>
                                    </Stack>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* SECTION 4: Our Position */}
            <Section className={styles.positionSection}>
                <Container>
                    <div className={styles.ecosystemMap}>
                        <Stack gap="space-3" align="center" className={styles.ecosystemNode}>
                            <span data-mono>Phase 01</span>
                            <h3>The Adda Labs</h3>
                            <p>Idea Incubation & Validation</p>
                        </Stack>
                        <div className={styles.connector}></div>
                        <Stack gap="space-3" align="center" className={styles.ecosystemNodeActive}>
                            <span data-mono>Phase 02</span>
                            <h3>TAL-VI</h3>
                            <p>System Implementation & Scale</p>
                        </Stack>
                    </div>
                </Container>
            </Section>

            {/* CTA */}
            <Section id="cta" noBorder className={styles.bottomCtaSection}>
                <Container>
                    <div className={styles.bottomCta}>
                        <Link href="/model" className={styles.nextModelLink}>
                            <span data-mono>Next:</span> Explore Our Model &rarr;
                        </Link>
                    </div>
                </Container>
            </Section>
        </div>
    );
}
