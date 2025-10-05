import React, { useState } from 'react';
import CourseForm from './CourseForm';
import './AdminCourseList.css';

const AdminCourseList = ({ courses, onCourseUpdated, onCourseDeleted, onRefresh }) => {
  const [editingCourse, setEditingCourse] = useState(null);
  const [deletingCourse, setDeletingCourse] = useState(null);

  const handleEdit = (course) => {
    setEditingCourse(course);
  };

  const handleDelete = async (courseId) => {
    if (window.confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
      setDeletingCourse(courseId);
      try {
        // Note: You'll need to add a delete endpoint to your backend
        // const response = await axios.delete(`http://localhost:3000/api/v1/admin/course/${courseId}`, {
        //   withCredentials: true
        // });
        
        // For now, just remove from local state
        onCourseDeleted(courseId);
      } catch (error) {
        console.error('Error deleting course:', error);
        alert('Failed to delete course');
      } finally {
        setDeletingCourse(null);
      }
    }
  };

  const handleCourseUpdated = (updatedCourse) => {
    onCourseUpdated(updatedCourse);
    setEditingCourse(null);
  };

  if (courses.length === 0) {
    return (
      <div className="no-courses">
        <div className="no-courses-icon">📚</div>
        <h3>No courses created yet</h3>
        <p>Start by creating your first course!</p>
      </div>
    );
  }

  return (
    <div className="admin-course-list">
      {editingCourse ? (
        <div className="edit-course-section">
          <div className="edit-header">
            <h3>Edit Course: {editingCourse.title}</h3>
            <button 
              onClick={() => setEditingCourse(null)}
              className="btn btn-outline"
            >
              Cancel Edit
            </button>
          </div>
          <CourseForm 
            mode="edit"
            course={editingCourse}
            onCourseUpdated={handleCourseUpdated}
          />
        </div>
      ) : (
        <div className="courses-grid">
          {courses.map((course) => (
            <div key={course._id} className="admin-course-card">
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
                
                <div className="course-meta">
                  <span className="course-price">${course.price}</span>
                  <span className="course-id">ID: {course._id.slice(-8)}</span>
                </div>
                
                <div className="course-actions">
                  <button 
                    onClick={() => handleEdit(course)}
                    className="btn btn-outline"
                  >
                    Edit
                  </button>
                  
                  <button 
                    onClick={() => handleDelete(course._id)}
                    disabled={deletingCourse === course._id}
                    className="btn btn-danger"
                  >
                    {deletingCourse === course._id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminCourseList;
