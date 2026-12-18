import React from "react";

// CSS Module — add your styles in UserProfile.module.css and import below
import styles from "./UserProfile.module.css";


// TODO: destructure props with defaults — name="Guest", role="Learner", avatarSrc
export default function UserProfile({name,role,avatarSrc}) {
  // TODO: fall back to a placeholder image if avatarSrc is falsy
  const src = avatarSrc?avatarSrc: "https://img.freepik.com/premium-vector/people-happy-face-woman-icon_24640-19185.jpg";

  return (
    // Apply styles via CSS Module classes (styles.card, styles.avatar, etc.)
    <div className={styles.card}>
      <img src={src} alt={name} className={styles.avatar} />
      <div className={styles.details}>
        <div className={styles.name}>{name}</div>
        <div className={styles.role}>{role}</div>
      </div>
    </div>
  );
}
