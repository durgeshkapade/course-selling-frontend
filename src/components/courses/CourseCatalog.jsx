import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CourseCard from './CourseCard';
import './CourseCatalog.css';

const CourseCatalog = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3000/api/v1/course/preview');
      
      if (response.data.courses) {
        setCourses(response.data.courses);
      }
    } catch (err) {
      setError('Failed to fetch courses. Please try again later.');
      console.error('Error fetching courses:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page course-catalog">
        <div className="catalog-header container">
          <h1>Course Catalog</h1>
          <p>Discover amazing courses to enhance your skills</p>
        </div>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading courses...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page course-catalog">
        <div className="catalog-header container">
          <h1>Course Catalog</h1>
          <p>Discover amazing courses to enhance your skills</p>
        </div>
        <div className="error-container">
          <p className="error-message">{error}</p>
          <button onClick={fetchCourses} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page course-catalog">
      <div className="catalog-header container">
        <h1>Course Catalog</h1>
        <p>Discover amazing courses to enhance your skills</p>
        {courses.length > 0 && (
          <p className="course-count">{courses.length} courses available</p>
        )}
      </div>

      {courses.length === 0 ? (
        <div className="no-courses">
          <div className="no-courses-icon">📚</div>
          <h3>No courses available</h3>
          <p>Check back later for new courses!</p>
        </div>
      ) : (
        <div className="courses-grid container">
          {courses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseCatalog;
