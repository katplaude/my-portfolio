import styles from './SkillTag.module.css';

interface SkillTagProps {
  skill: string;
  borderColor: string;
}

export default function SkillTag({ skill, borderColor }: SkillTagProps) {
  return (
    <div className={styles.skillTag} style={{ borderColor }}>
      <span className={styles.skillText}>{skill}</span>
    </div>
  )
}
