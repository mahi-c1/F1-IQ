import { useState, useEffect, createContext } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // only store user info
  const [loading, setLoading] = useState(true);

  // Verify token on mount
  useEffect(() => {
    const verifyToken = async () => {
      try {
        const res = await fetch('http://localhost:8000/auth/verify-token', {
          method: 'GET',
          credentials: 'include', // ✅ send cookies automatically
        });

        const data = await res.json();

        if (data.valid) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error('Error verifying token:', err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verifyToken();
  }, []); // run only once on mount

  // Logout function
  const logout = async () => {
    try {
      await fetch('http://localhost:8000/logout', {
        method: 'POST',
        credentials: 'include', // cookie deletion
      });
    } catch (err) {
      console.error('Logout failed:', err);
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
