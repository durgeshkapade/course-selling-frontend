import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import axios from 'axios';
import CourseForm from './CourseForm';
import AdminCourseList from './AdminCourseList';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { admin } = useAuth();
  const [activeTab, setActiveTab] = useState('courses');
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (activeTab === 'courses') {
      fetchCourses();
    }
  }, [activeTab]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3000/api/v1/admin/course/bulk', {
        withCredentials: true
      });
      
      if (response.data.courses) {
        setCourses(response.data.courses);
      }
    } catch (err) {
      setError('Failed to fetch courses');
      console.error('Error fetching courses:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCourseCreated = (newCourse) => {
    setCourses([...courses, newCourse]);
    setActiveTab('courses');
  };

  const handleCourseUpdated = (updatedCourse) => {
    setCourses(courses.map(course => 
      course._id === updatedCourse._id ? updatedCourse : course
    ));
    setActiveTab('courses');
  };

  const handleCourseDeleted = (courseId) => {
    setCourses(courses.filter(course => course._id !== courseId));
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome back, {admin?.firstName}!</p>
      </div>

      <div className="dashboard-tabs">
        <button 
          className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`}
          onClick={() => setActiveTab('courses')}
        >
          My Courses
        </button>
        <button 
          className={`tab-btn ${activeTab === 'create' ? 'active' : ''}`}
          onClick={() => setActiveTab('create')}
        >
          Create Course
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'courses' && (
          <div className="tab-content">
            <h2>My Courses</h2>
            {error && (
              <div className="error-container">
                <p className="error-message">{error}</p>
                <button onClick={fetchCourses} className="retry-btn">
                  Try Again
                </button>
              </div>
            )}
            
            {loading ? (
              <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading courses...</p>
              </div>
            ) : (
              <AdminCourseList 
                courses={courses}
                onCourseUpdated={handleCourseUpdated}
                onCourseDeleted={handleCourseDeleted}
                onRefresh={fetchCourses}
              />
            )}
          </div>
        )}

        {activeTab === 'create' && (
          <div className="tab-content">
            <h2>Create New Course</h2>
            <CourseForm 
              onCourseCreated={handleCourseCreated}
              mode="create"
            />
          </div>
        )}
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <h3>Total Courses</h3>
            <p className="stat-number">{courses.length}</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Total Students</h3>
            <p className="stat-number">0</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Revenue</h3>
            <p className="stat-number">$0</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
