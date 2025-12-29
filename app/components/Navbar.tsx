"use client";

import Link from 'next/link';

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <Link href="/" style={styles.button}>Home</Link>
      <Link href="/about" style={styles.button}>About</Link>
      <Link href="/contact" style={styles.button}>Contact</Link>
    </nav>
  );
};

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-around',
    padding: '10px',
    background: '#333',
  },
  button: {
    color: 'white',
    textDecoration: 'none',
    padding: '10px 20px',
    borderRadius: '5px',
  },
};

export default Navbar;