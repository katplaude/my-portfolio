import SkillTag from './SkillTag';
import styles from './ProjectCard.module.css';

export default function EdurinoSection() {
  const skills = [
    { name: "figma", color: "#CC27FF" },
    { name: "protopie", color: "#4AC3D0" },
    { name: "user testing", color: "#FFFF53" },
    { name: "react.js", color: "#FF8CD3" }
  ];

  return (
    <div className={styles.projectContainer}>
      <div className={styles.projectContent}>
        <div className={styles.imageSection}>
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/c9443ff2bc95627a5c31711e57b83a0ac23e83d6?width=450" 
            alt="Edurino game screen 1" 
            className="w-[225px] h-[399px] rounded-[20px] object-cover"
          />
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/a99d452869d67d126bd1cdbdd5f02bfd33a3b5f8?width=354" 
            alt="Edurino game screen 2" 
            className="w-[177px] h-[315px] rounded-[20px] object-cover mt-12"
          />
        </div>
        
        <div className={styles.contentSection}>
          <h3 className={styles.projectTitle} style={{ color: "#FFAC3D" }}>
            Edurino Educational Game - Point of Sale
          </h3>
          <p className={styles.projectDescription}>
            Developed a gamified experience in React.js for Edurino to promote learning among children through interactive storytelling.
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
