import styles from './HeroSection.module.css';

export default function Hero() {
  return (
    <div className={styles.heroContainer}>
      <div className={styles.cvButton}>
        <div className={styles.cvButtonInner}>
          <span className={styles.cvButtonText}>my cv</span>
        </div>
      </div>

      <img 
        src="https://api.builder.io/api/v1/image/assets/TEMP/ef87abe61b6d44c4507c7e74757b8e159e383aeb?width=2590" 
        alt="Header background" 
        className={styles.heroImage}
      />

      <div className={styles.mainTitle}>
        <h1 className={styles.mainTitleText}>
          hey, 
          <br />i&apos;m Katarina
        </h1>
      </div>

      <div className={styles.subtitle}>
        <p className={styles.subtitleText}>
          web development student in Berlin
        </p>
      </div>
    </div>
  )
}
