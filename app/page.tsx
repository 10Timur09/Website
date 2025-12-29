"use client";

import Navbar from './components/Navbar';
import globalStyles from './styles/globalStyles';

const HomePage = () => {
  return (
    <div style={globalStyles.container}>
      <Navbar />
      <main style={globalStyles.main}>
        <h1 style={globalStyles.heading}>Welcome to My Professional Website</h1>
        <p style={globalStyles.paragraph}>
          This is the main page of your application.
        </p>
        <div style={styles.iconContainer}>
          <a href="/stats" style={styles.icon}>
            <img src="/icons/stats-icon.png" alt="Stats" style={styles.image} />
            <p>Stats</p>
          </a>
          <a href="/work-experience" style={styles.icon}>
            <div style={styles.iconWithLabel}>
              <img src="/icons/work-icon.png" alt="Work Experience" style={styles.image} />
              <p>Work Experience</p>
            </div>
          </a>
          <a href="/projects" style={styles.icon}>
            <img src="/icons/projects-icon.png" alt="Projects" style={styles.image} />
            <p>Projects</p>
          </a>
        </div>
      </main>
      <footer style={globalStyles.footer}>
        <p>© 2025 My Website. All rights reserved.</p>
      </footer>
    </div>
  );
};

const styles = {
  ...globalStyles, 
  iconContainer: {
    display: 'flex',
    justifyContent: 'space-around',
    marginTop: '20px',
    gap: '40px', // Increased spacing between icons
  },
  icon: {
    textAlign: 'center',
    textDecoration: 'none',
    color: '#333',
  },
  image: {
    width: '30px', // Adjust size as needed
    height: '30px',
  },
  iconWithLabel: {
    display: 'flex',
    flexDirection: 'column', // Stack icon above label
    alignItems: 'center', // Center align both icon and label
  },
};

export default HomePage;