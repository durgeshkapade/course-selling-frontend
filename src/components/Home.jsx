import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="page home">
      <div className="hero-section container">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to CourseHub</h1>
          <p className="hero-subtitle">
            Discover amazing courses and enhance your skills with our comprehensive learning platform.
            Whether you're a student looking to learn or an instructor wanting to share knowledge,
            we've got you covered.
          </p>
          
          <div className="hero-actions">
            <Link to="/courses" className="btn btn-primary">
              Browse Courses
            </Link>
            
            {!isAuthenticated && (
              <>
                <Link to="/signup" className="btn btn-secondary">
                  Get Started
                </Link>
                <Link to="/login" className="btn btn-outline">
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>
        
        <div className="hero-image">
          <div className="image-placeholder">
            <span>📚</span>
            <p>Learn & Grow</p>
          </div>
        </div>
      </div>
      
      <div className="features-section">
        <h2>Why Choose CourseHub?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Quality Content</h3>
            <p>Carefully curated courses from expert instructors</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Learn at Your Pace</h3>
            <p>Access courses anytime, anywhere, on any device</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3>Practical Skills</h3>
            <p>Real-world projects and hands-on learning</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Certificates</h3>
            <p>Earn certificates upon course completion</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
