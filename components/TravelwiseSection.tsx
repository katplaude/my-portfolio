import SkillTag from './SkillTag';
import styles from './ProjectCard.module.css';

export default function TravelwiseSection() {
  const skills = [
    { name: "product discovery", color: "#CC27FF" },
    { name: "researching", color: "#4AC3D0" },
    { name: "wireframes", color: "#FFFF53" }
  ];

  return (
    <div className={styles.projectContainer}>
      <div className={styles.projectContent}>
        <div className={styles.contentSection}>
          <h3 className={styles.projectTitle} style={{ color: "#FFB1ED" }}>
            TravelWise App (Concept & Product Discovery)
          </h3>
          <p className={styles.projectDescription}>
            Created a detailed product discovery report and UI concept for a smart, budget-friendly travel app tailored to students and long-distance friend groups across Europe.
          </p>
          <div className={styles.skillsContainer}>
            {skills.map((skill, index) => (
              <SkillTag key={index} skill={skill.name} borderColor={skill.color} />
            ))}
          </div>
          <h4 className={styles.projectFilesTitle}>Project files</h4>
        </div>
        
        <div className={styles.imageSection}>
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/3280f3e6455e14c8432ff09bb37a959456a038c9?width=550" 
            alt="TravelWise app screen 1" 
            className="w-[275px] h-[491px] object-cover"
          />
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/e731f26818cceef8ddccd70e946db8023778537b?width=482" 
            alt="TravelWise app screen 2" 
            className="w-[241px] h-[429px] object-cover mt-8"
          />
        </div>
      </div>
    </div>
  );
}
