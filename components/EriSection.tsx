import SkillTag from './SkillTag';
import styles from './ProjectCard.module.css';

export default function EriSection() {
  const skills = [
    { name: "figma", color: "#CC27FF" },
    { name: "html", color: "#4AC3D0" },
    { name: "java script", color: "#FFFF53" },
    { name: "css", color: "#FF8CD3" }
  ];

  return (
    <div className={styles.projectContainer}>
      <div className={styles.projectContent}>
        <div className={styles.imageSection}>
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/3b5b84be73cccd75c420ad498273c422fdbf6f48?width=504" 
            alt="Café landing page" 
            className="w-[252px] h-[404px] rounded-[20px] object-cover"
          />
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/a25cdedb66875259947ae13d9bd907e4bbdf6809?width=440" 
            alt="Café menu" 
            className="w-[220px] h-[310px] rounded-[20px] object-cover mt-12"
          />
        </div>
        
        <div className={styles.contentSection}>
          <h3 className={styles.projectTitle} style={{ color: "#FEEBD3" }}>
            Family Café Landing Page and Menus
          </h3>
          <p className={styles.projectDescription}>
            Designed and built a landing page and menus for a small family-run café in Latvia.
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
