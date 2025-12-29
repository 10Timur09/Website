const globalStyles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
  },
  main: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    backgroundColor: '#f0f0f0',
    padding: '20px',
    textAlign: 'center',
  },
  heading: {
    color: '#333',
    margin: '20px 0',
    fontSize: '2.5rem',
  },
  paragraph: {
    color: '#666',
    lineHeight: 1.6,
    fontSize: '1.2rem',
    margin: '15px 0',
    maxWidth: '600px',
  },
  footer: {
    padding: '10px 20px',
    backgroundColor: '#333',
    color: 'white',
    textAlign: 'center',
  },
  button: {
    padding: '10px 20px',
    fontSize: '1rem',
    color: 'white',
    backgroundColor: '#0070f3',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
};

export default globalStyles;