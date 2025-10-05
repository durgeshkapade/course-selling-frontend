import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.defaults.withCredentials = true;
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      // Try to get user info from backend using cookies - use existing endpoints
      const response = await axios.get('http://localhost:3000/api/v1/user/purchases');
      if (response.data) {
        // Extract user info from the response
        const userData = response.data.user || { 
          email: 'user@example.com', 
          firstName: 'User', 
          lastName: 'Account' 
        };
        setUser(userData);
        setUserType('user');
      }
    } catch (userError) {
      try {
        // Try admin route if user route fails - use existing admin endpoint
        const adminResponse = await axios.get('http://localhost:3000/api/v1/admin/course/bulk');
        if (adminResponse.data) {
          // Extract admin info from the response
          const adminData = adminResponse.data.admin || { 
            email: 'admin@example.com', 
            firstName: 'Admin', 
            lastName: 'Account' 
          };
          setUser(adminData);
          setUserType('admin');
        }
      } catch (adminError) {
        // Both failed, user not authenticated
        setUser(null);
        setUserType(null);
      }
    } finally {
      setLoading(false);
    }
  };

  

  const login = async (email, password, type) => {
    try {
      const endpoint = type === 'admin' ? 'admin' : 'user';
      const response = await axios.post(`http://localhost:3000/api/v1/${endpoint}/signin`, {
        email,
        password
      }, {
        withCredentials: true
      });

      if (response?.data?.success) {
        const loggedInUser = type === 'admin' ? response.data.admin : response.data.user;
        if (loggedInUser) {
          setUser(loggedInUser);
          setUserType(type);
        }

        return { success: true };
      }

      return { success: false, message: response?.data?.message || 'Login failed' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      };
    }
  };



  const signup = async (userData, type) => {
    try {
      const endpoint = type === 'admin' ? 'admin' : 'user';
      const response = await axios.post(`http://localhost:3000/api/v1/${endpoint}/signup`, userData, {
        withCredentials: true
      });
      if (response.status === 200) {
        return { success: true, message: response.data.message };
      }
      return { success: false, message: response?.data?.message || 'Signup failed' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Signup failed'
      };
    }
  };





  const logout = async () => {
    try {
      // Try to logout from both user and admin endpoints to ensure cookies are cleared
      if (userType === 'admin') {
        await axios.post('http://localhost:3000/api/v1/admin/logout', {}, { withCredentials: true });
      } else {
        await axios.post('http://localhost:3000/api/v1/user/logout', {}, { withCredentials: true });
      }
    } catch (error) {
      console.error('Logout error:', error);
      // Even if backend logout fails, clear frontend state
    } finally {
      // Clear frontend state regardless of backend response
      setUser(null);
      setUserType(null);
      
      // Force a fresh auth check to ensure cookies are cleared
      setTimeout(() => {
        checkAuthStatus();
      }, 100);
    }
  };




  const value = {
    user,
    userType,
    loading,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
    isUser: userType === 'user',
    isAdmin: userType === 'admin'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
