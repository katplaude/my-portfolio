import BackgroundDecorations from './BackgroundDecorations';
import Hero from './Hero';
import MyPortfolioSection from './MyPortfolioSection';
import AquaverseSection from './AquaverseSection';
import ModulorSection from './ModulorSection';
import EdurinoSection from './EdurinoSection';
import TravelwiseSection from './TravelwiseSection';
import EriSection from './EriSection';
import ContactSection from './ContactSection';
import SectionDivider from './SectionDivider';
import styles from './Portfolio.module.css';

export default function Portfolio() {
  return (
      <div className={styles.container}>
        <BackgroundDecorations />

        <div className={styles.mainContent}>
          <Hero />
          <MyPortfolioSection />

          <SectionDivider />
          <AquaverseSection />

          <SectionDivider />
          <ModulorSection />

          <SectionDivider />
          <EdurinoSection />

          <SectionDivider />
          <TravelwiseSection />

          <SectionDivider />
          <EriSection />

          <SectionDivider />
          <ContactSection />
        </div>
      </div>
  )
}