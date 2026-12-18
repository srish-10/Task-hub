import React from "react";
import UserProfile from "./UserProfile";
import TodoApp from "./TodoApp";
import QuoteFetcher from "./QuoteFetcher";

// CSS Module — add your styles in App.module.css and import below
import styles from "./App.module.css";

export default function App() {
  return (
    <div  className={styles.container} >
      <h1 className={styles.heading} >TaskHub</h1>

      <div className={styles.content} >
        <UserProfile
          name="Maya Patel"
          role="Frontend Intern"
          avatarSrc="https://img.freepik.com/premium-vector/people-happy-face-woman-icon_24640-19185.jpg"
        />
        <TodoApp />
        <QuoteFetcher />
      </div>
    </div>
  );
}
