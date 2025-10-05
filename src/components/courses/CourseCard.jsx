import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './CourseCard.css';

const CourseCard = ({ course }) => {
  const { isAuthenticated, isUser } = useAuth();

  return (
    <div className="course-card">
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
          {course.description?.length > 100 
            ? `${course.description.substring(0, 100)}...` 
            : course.description
          }
        </p>
        
        <div className="course-footer">
          <div className="course-price">
            <span className="price-amount">${course.price}</span>
          </div>
          
          <div className="course-actions">
            <Link to={`/courses/${course._id}`} className="btn btn-outline">
              View Details
            </Link>
            
            {isAuthenticated && isUser && (
              <button className="btn btn-primary">
                Purchase
              </button>
            )}
            
            {!isAuthenticated && (
              <Link to="/login" className="btn btn-primary">
                Login to Purchase
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
