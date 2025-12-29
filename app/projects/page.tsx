"use client";

import Navbar from '../components/Navbar';
import styles from '../styles/globalStyles';

const ProjectsPage = () => {
  return (
    <div style={styles.container}>
      <Navbar />
      <main style={styles.main}>
        <h1 style={styles.heading}>Projects</h1>
        <p style={styles.paragraph}>
          Here you can view my projects.
        </p>
      </main>
      <footer style={styles.footer}>
        <p>© 2025 My Website. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default ProjectsPage;