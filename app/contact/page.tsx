"use client";

import Navbar from '../components/Navbar';
import styles from '../styles/globalStyles';

const ContactPage = () => {
  return (
    <div style={styles.container}>
      <Navbar />
      <main style={styles.main}>
        <h1 style={styles.heading}>Contact Me</h1>
        <p style={styles.paragraph}>email: timurten1234@gmail.com</p>
        <p style={styles.paragraph}>LinkedIn: https://www.linkedin.com/in/timurten10/</p>
        <p style={styles.paragraph}>WA: +852-9476-4553</p>
      </main>
      <footer style={styles.footer}>
        <p>© 2025 My Website. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default ContactPage;