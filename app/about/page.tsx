"use client";

import Navbar from '../components/Navbar';
import styles from '../styles/globalStyles';

const AboutPage = () => {
  return (
    <div style={styles.container}>
      <Navbar />
      <main style={styles.main}>
        <h1 style={styles.heading}>About Us</h1>
        <p style={styles.paragraph}>
          I am a sophomore student at HKBU, CS & Statistics. Claim to be coder. NIS alumni. Guitar enjoyer.
        </p>
      </main>
      <footer style={styles.footer}>
        <p>© 2025 My Website. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default AboutPage;