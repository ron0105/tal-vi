import styles from "./page.module.css";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Stack } from "@/components/layout/Stack";

export default function Model() {
    return (
        <div className={styles.wrapper}>
            {/* HERO */}
            <Section isHero>
                <Container>
                    <Stack gap="space-4">
                        <span className={`${styles.subline} fade-in delay-100`}>TAL-VI Blueprint</span>
                        <Stack gap="space-4">
                            <h1 className={`${styles.heroHeadline} fade-in-up delay-200`}>
                                THE 3-LAYER<br />
                                ARCHITECTURE.
                            </h1>
                            <p className={`${styles.supportingCopy} fade-in delay-300`}>
                                A system blueprint designed for founders. We separate the operational backbone into Structural, Digital, and Narrative layers to eliminate scale friction.
                            </p>
                        </Stack>
                    </Stack>
                </Container>
            </Section>

            {/* VISUAL STRUCTURAL DIAGRAM (CSS grid logic diagram) */}
            <Section className={styles.diagramSection}>
                <Container>
                    <div className={styles.diagramWrapper}>
                        <div className={styles.diagramLayer}>
                            <div className={styles.layerNode}>03</div>
                            <div className={styles.layerLine}></div>
                            <div className={styles.layerLabel}>Narrative Infrastructure</div>
                        </div>
                        <div className={styles.diagramLayer}>
                            <div className={styles.layerNode}>02</div>
                            <div className={styles.layerLine}></div>
                            <div className={styles.layerLabel}>Digital Infrastructure</div>
                        </div>
                        <div className={styles.diagramLayer}>
                            <div className={styles.layerNode} style={{ borderColor: '#F5F5F5', color: '#F5F5F5' }}>01</div>
                            <div className={styles.layerLine} style={{ backgroundColor: '#525252' }}></div>
                            <div className={styles.layerLabel} style={{ color: '#FFFFFF' }}>Structural Infrastructure (Base)</div>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* STRUCTURAL LAYER */}
            <Section>
                <Container>
                    <div className={styles.layerGrid}>
                        <div className={styles.layerHeader}>
                            <span data-mono className={styles.layerTag}>Base Layer</span>
                            <h2 className={styles.sectionHeadline}>Structural Infrastructure</h2>
                        </div>
                        <Stack gap="space-6" className={styles.layerContent}>
                            <Stack gap="space-3" className={styles.analysisBlock}>
                                <h4>What It Solves</h4>
                                <p>Operational chaos. Cross-functional collision. The founder acting as the sole decision-maker for every minor workflow.</p>
                            </Stack>
                            <Stack gap="space-3" className={styles.analysisBlock}>
                                <h4>What We Design</h4>
                                <ul>
                                    <li>Organizational Mapping</li>
                                    <li>Role Definition & Authority Boundaries</li>
                                    <li>Sequential Hiring Roadmaps</li>
                                    <li>Objective & KPI Frameworks</li>
                                </ul>
                            </Stack>
                            <Stack gap="space-3" className={styles.analysisBlock}>
                                <h4>Why It Matters</h4>
                                <p>You cannot delegate authority safely if you haven&apos;t defined the boundaries. Structure is the prerequisite for speed.</p>
                            </Stack>
                        </Stack>
                    </div>
                </Container>
            </Section>

            {/* DIGITAL LAYER */}
            <Section>
                <Container>
                    <div className={styles.layerGrid}>
                        <div className={styles.layerHeader}>
                            <span data-mono className={styles.layerTag}>Mid Layer</span>
                            <h2 className={styles.sectionHeadline}>Digital Infrastructure</h2>
                        </div>
                        <Stack gap="space-6" className={styles.layerContent}>
                            <Stack gap="space-3" className={styles.analysisBlock}>
                                <h4>What It Solves</h4>
                                <p>Fragmented data. Manual, error-prone execution. Relying on human memory rather than systemic automation.</p>
                            </Stack>
                            <Stack gap="space-3" className={styles.analysisBlock}>
                                <h4>What We Design</h4>
                                <ul>
                                    <li>Positioning-led, Conversion-Optimized Web Properties</li>
                                    <li>CRM Workflow Design</li>
                                    <li>Automated Lead Routing & Pipelines</li>
                                    <li>Analytics & Source-of-Truth Dashboards</li>
                                </ul>
                            </Stack>
                            <Stack gap="space-3" className={styles.analysisBlock}>
                                <h4>Why It Matters</h4>
                                <p>If a human has to click a button that a machine could trigger, you are wasting payroll. Digital infrastructure creates leverage.</p>
                            </Stack>
                        </Stack>
                    </div>
                </Container>
            </Section>

            {/* NARRATIVE LAYER */}
            <Section>
                <Container>
                    <div className={styles.layerGrid}>
                        <div className={styles.layerHeader}>
                            <span data-mono className={styles.layerTag}>Top Layer</span>
                            <h2 className={styles.sectionHeadline}>Narrative Infrastructure</h2>
                        </div>
                        <Stack gap="space-6" className={styles.layerContent}>
                            <Stack gap="space-3" className={styles.analysisBlock}>
                                <h4>What It Solves</h4>
                                <p>Commoditization. Confusing the market. The founder sounding identical to every other competitor in the space.</p>
                            </Stack>
                            <Stack gap="space-3" className={styles.analysisBlock}>
                                <h4>What We Design</h4>
                                <ul>
                                    <li>Founder Positioning & Identity</li>
                                    <li>LinkedIn Authority Architecture</li>
                                    <li>Core Messaging Frameworks</li>
                                    <li>Scalable Content Operating Models</li>
                                </ul>
                            </Stack>
                            <Stack gap="space-3" className={styles.analysisBlock}>
                                <h4>Why It Matters</h4>
                                <p>A structurally perfect company still fails if the market doesn&apos;t understand why it matters. Narrative commands premium positioning.</p>
                            </Stack>
                        </Stack>
                    </div>
                </Container>
            </Section>

            {/* SYSTEM LOGIC (PHILOSOPHICAL SECTION) */}
            <Section noBorder className={styles.systemLogicSection}>
                <Container narrow>
                    <Stack gap="space-7" align="center" className={styles.logicContainer}>
                        <h2 className={styles.logicHeadline}>System Logic</h2>
                        <Stack gap="space-4" align="center" className={styles.logicFlow}>
                            <div className={styles.logicStep}>Structure enables delegation.</div>
                            <div className={styles.logicStep}>Delegation enables scale.</div>
                            <div className={styles.logicStep}>Scale requires systems.</div>
                            <div className={styles.logicStep}>Systems require design.</div>
                        </Stack>
                    </Stack>
                </Container>
            </Section>

            {/* CTA */}
            <Section id="cta" noBorder className={styles.bottomCtaSection}>
                <Container>
                    <div className={styles.bottomCta}>
                        <Link href="/contact" className={styles.nextModelLink}>
                            <span data-mono>Next:</span> Request Infrastructure Diagnostic &rarr;
                        </Link>
                    </div>
                </Container>
            </Section>
        </div>
    );
}
