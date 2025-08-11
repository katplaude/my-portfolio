import SkillTag from './SkillTag';
import styles from './ProjectCard.module.css';

export default function AquaverseSection() {
  const skills = [
    { name: "figma", color: "#CC27FF" },
    { name: "protopie", color: "#4AC3D0" },
    { name: "user testing", color: "#FFFF53" },
    { name: "teamwork", color: "#FF8CD3" }
  ];

  return (
    <div className={styles.projectContainer}>
      <div className={styles.projectContent}>
        <div className={styles.imageSection}>
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/3d17fd32e94e39ecc33b9de3af4361be88deaa7c?width=700" 
            alt="Aquaverse project" 
            className="w-[350px] h-[450px] rounded-[20px] object-cover"
          />
        </div>
        
        <div className={styles.contentSection}>
          <h3 className={styles.projectTitle} style={{ color: "#DAFF00" }}>
            Mental Health Awareness App
          </h3>
          <p className={styles.projectDescription}>
            Designed a mobile app and landing page promoting hydration and nutrition for school students, with a strong UX/UI focus.
          </p>
          <div className={styles.skillsContainer}>
            {skills.map((skill, index) => (
              <SkillTag key={index} skill={skill.name} borderColor={skill.color} />
            ))}
          </div>
          <h4 className={styles.projectFilesTitle}>Project files</h4>
        </div>
      </div>
    </div>
  );
}
