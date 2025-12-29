"use client";

import Navbar from '../components/Navbar';
import styles from '../styles/globalStyles';

const StatsPage = () => {
  return (
    <div style={styles.container}>
      <Navbar />
      <main style={styles.main}>
        <h1 style={styles.heading}>Statistics</h1>
        <p style={styles.paragraph}>
          Here you can find various statistics related to my work.
        </p>
      </main>
      <footer style={styles.footer}>
        <p>© 2025 My Website. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default StatsPage;