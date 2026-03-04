import styles from "./layout.module.css";
import React from "react";

type SpaceToken = "space-1" | "space-2" | "space-3" | "space-4" | "space-5" | "space-6" | "space-7" | "space-8" | "space-9" | "space-10";

interface StackProps {
    children: React.ReactNode;
    gap?: SpaceToken;
    horizontal?: boolean;
    wrap?: boolean;
    className?: string;
    align?: "center" | "flex-start" | "flex-end" | "stretch";
    justify?: "center" | "flex-start" | "flex-end" | "space-between" | "space-around";
}

export function Stack({
    children,
    gap = "space-3",
    horizontal,
    wrap,
    className = "",
    align,
    justify
}: StackProps) {
    let classes = styles.stack;
    if (horizontal) classes += ` ${styles.stackHorizontal}`;
    if (wrap) classes += ` ${styles.stackWrap}`;
    if (className) classes += ` ${className}`;

    const style: React.CSSProperties = {
        gap: `var(--${gap})`,
        ...(align && { alignItems: align }),
        ...(justify && { justifyContent: justify })
    };

    return (
        <div className={classes} style={style}>
            {children}
        </div>
    );
}
