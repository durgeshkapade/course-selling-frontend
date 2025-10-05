import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CourseForm.css';

const CourseForm = ({ mode = 'create', course = null, onCourseCreated, onCourseUpdated }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    imageUrl: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (mode === 'edit' && course) {
      setFormData({
        title: course.title || '',
        description: course.description || '',
        price: course.price || '',
        imageUrl: course.imageUrl || ''
      });
    }
  }, [mode, course]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Form validation
    if (!formData.title || !formData.description || !formData.price || !formData.imageUrl) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    if (isNaN(formData.price) || parseFloat(formData.price) <= 0) {
      setError('Please enter a valid price');
      setLoading(false);
      return;
    }

    try {
      let response;
      
      if (mode === 'create') {
        response = await axios.post('http://localhost:3000/api/v1/admin/course', formData, {
          withCredentials: true
        });
        
        if (response.data.message === "Course Created") {
          setSuccess('Course created successfully!');
          setFormData({ title: '', description: '', price: '', imageUrl: '' });
          
          if (onCourseCreated) {
            onCourseCreated({
              _id: response.data.courseId,
              ...formData,
              price: parseFloat(formData.price)
            });
          }
        }
      } else {
        // Edit mode
        response = await axios.put('http://localhost:3000/api/v1/admin/course', {
          ...formData,
          courseId: course._id
        }, {
          withCredentials: true
        });
        
        if (response.data.message === "Course Updated Successfully") {
          setSuccess('Course updated successfully!');
          
          if (onCourseUpdated) {
            onCourseUpdated({
              ...course,
              ...formData,
              price: parseFloat(formData.price)
            });
          }
        } else {
          setError(response.data.message);
        }
      }
    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError(`Failed to ${mode} course. Please try again.`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="course-form-container">
      <form onSubmit={handleSubmit} className="course-form">
        <div className="form-group">
          <label htmlFor="title">Course Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Enter course title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Course Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Enter course description"
            rows="4"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Price ($) *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="imageUrl">Image URL *</label>
            <input
              type="url"
              id="imageUrl"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleInputChange}
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading 
              ? (mode === 'create' ? 'Creating...' : 'Updating...') 
              : (mode === 'create' ? 'Create Course' : 'Update Course')
            }
          </button>
          
          {mode === 'edit' && (
            <button 
              type="button" 
              className="btn btn-outline"
              onClick={() => {
                setFormData({
                  title: course.title || '',
                  description: course.description || '',
                  price: course.price || '',
                  imageUrl: course.imageUrl || ''
                });
                setError('');
                setSuccess('');
              }}
            >
              Reset
            </button>
          )}
        </div>
      </form>

      {formData.imageUrl && (
        <div className="image-preview">
          <h3>Image Preview</h3>
          <div className="preview-container">
            <img 
              src={formData.imageUrl} 
              alt="Course preview" 
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            <div className="image-error" style={{ display: 'none' }}>
              <span>⚠️</span>
              <p>Invalid image URL</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseForm;
