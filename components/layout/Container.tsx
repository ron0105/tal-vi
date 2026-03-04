import styles from "./layout.module.css";
import React from "react";

interface ContainerProps {
    children: React.ReactNode;
    narrow?: boolean;
    className?: string;
}

export function Container({ children, narrow, className = "" }: ContainerProps) {
    let classes = styles.container;
    if (narrow) classes += ` ${styles.containerNarrow}`;
    if (className) classes += ` ${className}`;

    return (
        <div className={classes}>
            {children}
        </div>
    );
}
