"use client";

import Navbar from '../components/Navbar';
import styles from '../styles/globalStyles';

const ContactPage = () => {
  return (
    <div style={styles.container}>
      <Navbar />
      <main style={styles.main}>
        <h1 style={styles.heading}>Contact Us</h1>
        <p style={styles.paragraph}>You can reach us at: contact@example.com</p>
      </main>
      <footer style={styles.footer}>
        <p>© 2025 My Website. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default ContactPage;