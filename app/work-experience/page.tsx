"use client";

import Navbar from '../components/Navbar';
import styles from '../styles/globalStyles';

const WorkExperiencePage = () => {
  return (
    <div style={styles.container}>
      <Navbar />
      <main style={styles.main}>
        <h1 style={styles.heading}>Work Experience</h1>
        <p style={styles.paragraph}>
          This page details my professional work experience.
        </p>
      </main>
      <footer style={styles.footer}>
        <p>© 2025 My Website. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default WorkExperiencePage;