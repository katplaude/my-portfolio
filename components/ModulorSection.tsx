import SkillTag from './SkillTag';
import styles from './ProjectCard.module.css';

export default function ModulorSection() {
  const skills = [
    { name: "figma", color: "#CC27FF" },
    { name: "dart", color: "#4AC3D0" },
    { name: "strapi", color: "#FFFF53" },
    { name: "teamwork", color: "#FF8CD3" }
  ];

  return (
    <div className={styles.projectContainer}>
      <div className={styles.projectContent}>
        <div className={styles.contentSection}>
          <h3 className={styles.projectTitle} style={{ color: "#B4B1FF" }}>
            Modulor Vending App
          </h3>
          <p className={styles.projectDescription}>
            Designed and built a functional prototype of a vending machine app using Dart and Strapi, helping students access study supplies at university.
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
            src="https://api.builder.io/api/v1/image/assets/TEMP/a9c665bfa25efb54d47708c93277ffa7f59ff865?width=536" 
            alt="Modulor app screen 1" 
            className="w-[268px] h-[478px] object-cover"
          />
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/59ef7b8ae761c570fa83d45f6f32bfb259587095?width=460" 
            alt="Modulor app screen 2" 
            className="w-[230px] h-[410px] object-cover mt-8"
          />
        </div>
      </div>
    </div>
  );
}
