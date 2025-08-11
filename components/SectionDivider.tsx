import styles from './SectionDivider.module.css';

interface SectionDividerProps {
  className?: string;
}

export default function SectionDivider({ className = "" }: SectionDividerProps) {
  return (
    <div className={`${styles.divider} ${className}`}></div>
  )
}
