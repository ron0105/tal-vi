import styles from "./layout.module.css";
import React from "react";

interface SectionProps {
    children: React.ReactNode;
    id?: string;
    isHero?: boolean;
    noBorder?: boolean;
    className?: string;
}

export function Section({ children, id, isHero, noBorder, className = "" }: SectionProps) {
    let classes = isHero ? styles.sectionHero : styles.section;
    if (noBorder) classes += ` ${styles.sectionNoBorder}`;
    if (className) classes += ` ${className}`;

    return (
        <section id={id} className={classes}>
            {children}
        </section>
    );
}
