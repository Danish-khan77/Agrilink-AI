import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const response = await fetch(`${API_BASE_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          // Map full_name to name for frontend compatibility
          const userData = { ...data, name: data.full_name };
          setUser(userData);
        } else {
          localStorage.removeItem('token');
        }
      } catch (error) {
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const login = async (email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('token', data.token);
        // Map full_name to name for frontend compatibility
        const userData = { ...data.user, name: data.user.full_name };
        setUser(userData);
        return { success: true, user: userData };
      } else {
        const error = await response.json();
        return { success: false, error: error.detail || 'Login failed' };
      }
    } catch (error) {
      return { success: false, error: 'Login failed' };
    }
  };

  const signup = async (userData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('token', data.token);
        // Map full_name to name for frontend compatibility
        const userData = { ...data.user, name: data.user.full_name };
        setUser(userData);
        return { success: true, user: userData };
      } else {
        const error = await response.json();
        return { success: false, error: error.detail || 'Signup failed' };
      }
    } catch (error) {
      return { success: false, error: 'Signup failed' };
    }
  };

  const register = async (userData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                error: data.detail || 'Registration failed',
            };
        }

        localStorage.setItem('token', data.token);

        const userData = {
            ...data.user,
            name: data.user.full_name,
        };

        setUser(userData);

        return {
            success: true,
            user: userData,
        };

    } catch (error) {
        console.error('Farmer registration error:', error);

        return {
            success: false,
            error: 'Unable to connect to the server',
        };
    }
  };

  const updateUser = async (userData) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/users/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(userData)
      });
      if (response.ok) {
        const data = await response.json();
        // Map full_name to name for frontend compatibility
        const userData = { ...data, name: data.full_name };
        setUser(userData);
        return { success: true, user: userData };
      } else {
        const error = await response.json();
        return { success: false, error: error.detail || 'Update failed' };
      }
    } catch (error) {
      return { success: false, error: 'Update failed' };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, loading, isAuthenticated, login, signup, register, updateUser, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}