import Link from "next/link";
import styles from "./Navigation.module.css";

export default function Navigation() {
    return (
        <nav className={styles.nav}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    <div className={styles.logoSquare}></div> TAL_VI.OS
                </Link>
                <div className={styles.links}>
                    <Link href="/about" className={styles.link}>
                        [ About ]
                    </Link>
                    <Link href="/model" className={styles.link}>
                        [ Model ]
                    </Link>
                    <Link href="/contact" className={styles.link}>
                        [ Contact ]
                    </Link>
                    <a href="https://theaddalabs.com" target="_blank" rel="noopener noreferrer" className={styles.link} style={{ opacity: 0.5 }}>
                        [ Back to TAL ]
                    </a>
                </div>
                <a href="mailto:founder@theaddalabs.com" className={styles.contactBtn}>
                    DIAGNOSTIC
                </a>
            </div>
        </nav>
    );
}
