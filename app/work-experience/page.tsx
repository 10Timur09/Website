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
          1. Hong Kong Motion Expert (Data Strategy Analyst) - June 2025 to August 2025
          2. Bridge AI Gaming (Intern Software Engineer) - December 2025 to February 2026
        </p>
      </main>
      <footer style={styles.footer}>
        <p>© 2025 My Website. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default WorkExperiencePage;