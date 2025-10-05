import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import axios from 'axios';
import './CourseDetails.css';

const CourseDetails = () => {
  const { courseId } = useParams();
  const { isAuthenticated, isUser } = useAuth();
  const navigate = useNavigate();
  
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [purchasing, setPurchasing] = useState(false);
  const [purchaseMessage, setPurchaseMessage] = useState('');

  useEffect(() => {
    fetchCourseDetails();
  }, [courseId]);

  const fetchCourseDetails = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:3000/api/v1/course/preview`);
      
      if (response.data.courses) {
        const foundCourse = response.data.courses.find(c => c._id === courseId);
        if (foundCourse) {
          setCourse(foundCourse);
        } else {
          setError('Course not found');
        }
      }
    } catch (err) {
      setError('Failed to fetch course details');
      console.error('Error fetching course:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      setPurchasing(true);
      setPurchaseMessage('');
      
      const response = await axios.post('http://localhost:3000/api/v1/course/purchase', {
        courseId: courseId
      }, {
        withCredentials: true
      });

      if (response.data.message === "Purchase Course Successfully") {
        setPurchaseMessage('Course purchased successfully!');
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      } else {
        setPurchaseMessage(response.data.message);
      }
    } catch (err) {
      if (err.response?.data?.message) {
        setPurchaseMessage(err.response.data.message);
      } else {
        setPurchaseMessage('Failed to purchase course. Please try again.');
      }
    } finally {
      setPurchasing(false);
    }
  };

  if (loading) {
    return (
      <div className="course-details">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading course details...</p>
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="course-details">
        <div className="error-container">
          <h2>Course Not Found</h2>
          <p>{error || 'The course you are looking for does not exist.'}</p>
          <button onClick={() => navigate('/courses')} className="btn btn-primary">
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="course-details">
      <div className="course-header">
        <button onClick={() => navigate('/courses')} className="back-btn">
          ← Back to Courses
        </button>
        
        <div className="course-hero">
          <div className="course-image-large">
            {course.imageUrl ? (
              <img src={course.imageUrl} alt={course.title} />
            ) : (
              <div className="course-image-placeholder-large">
                <span>📚</span>
              </div>
            )}
          </div>
          
          <div className="course-info">
            <h1 className="course-title-large">{course.title}</h1>
            <p className="course-description-large">{course.description}</p>
            
            <div className="course-meta">
              <div className="course-price-large">
                <span className="price-label">Price:</span>
                <span className="price-amount-large">${course.price}</span>
              </div>
              
              <div className="course-actions-large">
                {isAuthenticated && isUser ? (
                  <button 
                    onClick={handlePurchase}
                    disabled={purchasing}
                    className="btn btn-primary btn-large"
                  >
                    {purchasing ? 'Processing...' : 'Purchase Course'}
                  </button>
                ) : (
                  <button 
                    onClick={() => navigate('/login')}
                    className="btn btn-primary btn-large"
                  >
                    Login to Purchase
                  </button>
                )}
              </div>
            </div>
            
            {purchaseMessage && (
              <div className={`purchase-message ${purchaseMessage.includes('successfully') ? 'success' : 'info'}`}>
                {purchaseMessage}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="course-content-detailed">
        <div className="course-section">
          <h2>What You'll Learn</h2>
          <p>This comprehensive course will provide you with the knowledge and skills needed to master the subject matter.</p>
        </div>
        
        <div className="course-section">
          <h2>Course Requirements</h2>
          <ul>
            <li>Basic computer skills</li>
            <li>Internet connection</li>
            <li>Dedication to learn</li>
          </ul>
        </div>
        
        <div className="course-section">
          <h2>Who This Course Is For</h2>
          <p>This course is designed for beginners and intermediate learners who want to expand their knowledge in this field.</p>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
