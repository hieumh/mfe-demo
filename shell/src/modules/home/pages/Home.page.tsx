import type { FC } from 'react';

const HomePage: FC = () => {
  return (
    <div style={styles.container}>
      <h2>🏠 Welcome to Home Page</h2>
      <p>This is the home page of the Shell application.</p>
      <div style={styles.info}>
        <h3>Available Routes:</h3>
        <ul>
          <li>
            <a href="/login">Login</a> - User authentication
          </li>
          <li>
            <a href="/register">Register</a> - Create new account
          </li>
          <li>
            <a href="/dashboard">Dashboard</a> - Main dashboard (MFE)
          </li>
          <li>
            <a href="/profile">Profile</a> - User profile (MFE)
          </li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    maxWidth: '800px',
    margin: '0 auto',
  },
  info: {
    marginTop: '30px',
    padding: '20px',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    border: '1px solid #e0e0e0',
  },
};

export default HomePage;
