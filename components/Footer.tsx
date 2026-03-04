import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.top}>
                    <div className={styles.brand}>
                        <h3 data-mono>TAL Venture Infrastructure</h3>
                        <p>Systems and Execution for Early-Stage Ventures.</p>
                    </div>
                    <div className={styles.status}>
                        <span data-mono className={styles.accentText}>[ INFRASTRUCTURE: ONLINE ]</span>
                    </div>
                </div>
                <div className={styles.bottom}>
                    <p className={styles.copyright}>&copy; {new Date().getFullYear()} TAL Venture Infrastructure. All rights reserved.</p>
                    <div className={styles.meta}>
                        <span data-mono>Structure before scale.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
