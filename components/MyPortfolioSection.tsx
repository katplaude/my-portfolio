import styles from './HeroSection.module.css';

export default function MyPortfolioSection() {
    return (
        <div className={styles.portfolioContainer}>
            <div className={styles.portfolioTitle}>
                <h2 className={styles.portfolioTitleText}>
                    my portfolio
                </h2>
            </div>

            <div className={styles.description}>
                <p className={styles.descriptionText}>
                    <span className={styles.descriptionBold}>i&apos;m passionate about turning ideas into websites people </span>
                    <span className={styles.descriptionHighlight}>actually enjoy using.</span>
                    <br />
                    <span className={styles.descriptionNormal}>here&apos;s where I share some of my projects, experiments and a bit of my design brain.</span>
                </p>
            </div>
        </div>
    )
}