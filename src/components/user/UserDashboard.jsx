import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import axios from 'axios';
import './UserDashboard.css';

const UserDashboard = () => {
  const { user } = useAuth();
  const [purchases, setPurchases] = useState([]);
  const [courseData, setCourseData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPurchases();
  }, []);

  const fetchPurchases = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3000/api/v1/user/purchases', {
        withCredentials: true
      });
      
      if (response.data) {
        setPurchases(response.data.purchases || []);
        setCourseData(response.data.courseData || []);
      }
    } catch (err) {
      setError('Failed to fetch your purchases');
      console.error('Error fetching purchases:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="user-dashboard">
        <div className="dashboard-header">
          <h1>My Dashboard</h1>
          <p>Welcome back, {user?.firstName}!</p>
        </div>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your courses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-dashboard">
      <div className="dashboard-header">
        <h1>My Dashboard</h1>
        <p>Welcome back, {user?.firstName}!</p>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <h2>My Purchased Courses</h2>
          
          {error && (
            <div className="error-container">
              <p className="error-message">{error}</p>
              <button onClick={fetchPurchases} className="retry-btn">
                Try Again
              </button>
            </div>
          )}

          {purchases.length === 0 ? (
            <div className="no-purchases">
              <div className="no-purchases-icon">📚</div>
              <h3>No courses purchased yet</h3>
              <p>Start your learning journey by exploring our course catalog!</p>
              <Link to="/courses" className="btn btn-primary">
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="purchased-courses">
              {courseData.map((course) => (
                <div key={course._id} className="purchased-course-card">
                  <div className="course-image">
                    {course.imageUrl ? (
                      <img src={course.imageUrl} alt={course.title} />
                    ) : (
                      <div className="course-image-placeholder">
                        <span>📚</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="course-content">
                    <h3 className="course-title">{course.title}</h3>
                    <p className="course-description">
                      {course.description?.length > 150 
                        ? `${course.description.substring(0, 150)}...` 
                        : course.description
                      }
                    </p>
                    
                    <div className="course-meta">
                      <span className="course-price">${course.price}</span>
                      <span className="purchase-date">
                        Purchased on {new Date().toLocaleDateString()}
                      </span>
                    </div>
                    
                    <div className="course-actions">
                      <button className="btn btn-primary">
                        Access Course
                      </button>
                      <Link to={`/courses/${course._id}`} className="btn btn-outline">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dashboard-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <Link to="/courses" className="quick-action-card">
              <div className="action-icon">🔍</div>
              <h3>Browse More Courses</h3>
              <p>Discover new skills and knowledge</p>
            </Link>
            
            <div className="quick-action-card">
              <div className="action-icon">📊</div>
              <h3>Learning Progress</h3>
              <p>Track your course completion</p>
            </div>
            
            <div className="quick-action-card">
              <div className="action-icon">🏆</div>
              <h3>Certificates</h3>
              <p>View your earned certificates</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
