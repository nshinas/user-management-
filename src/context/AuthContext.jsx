import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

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
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      const response = await authAPI.login(credentials);
      
      if (response.access_token) {
        const userData = {
          id: response.id,
          first_name: response.first_name,
          last_name: response.last_name,
          email: response.email,
          role: response.role,
          role_type: response.role_type
        };
        
        localStorage.setItem('token', response.access_token);
        localStorage.setItem('user', JSON.stringify(userData));
        
        if (response.companies) {
          if (Array.isArray(response.companies)) {
            localStorage.setItem('company_id', response.companies[0].id);
          } else {
            localStorage.setItem('company_id', response.companies.id);
          }
        }
        
        setToken(response.access_token);
        setUser(userData);
        
        return { success: true };
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('company_id');
      setToken(null);
      setUser(null);
    }
  };

  const value = {
    user,
    token,
    login,
    logout,
    isAuthenticated: !!token
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};





// import React, { createContext, useContext, useState, useEffect } from 'react';
// import { authAPI } from '../services/api';

// const AuthContext = createContext();

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(localStorage.getItem('token'));
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Check if user is logged in on app start
//     const savedToken = localStorage.getItem('token');
//     const savedUser = localStorage.getItem('user');
    
//     if (savedToken && savedUser) {
//       setToken(savedToken);
//       setUser(JSON.parse(savedUser));
//     }
//     setLoading(false);
//   }, []);

//   const login = async (credentials) => {
//     try {
//       const response = await authAPI.login(credentials);
      
//       if (response.access_token) {
//         const userData = {
//           id: response.id,
//           first_name: response.first_name,
//           last_name: response.last_name,
//           email: response.email,
//           role: response.role,
//           role_type: response.role_type
//         };
        
//         localStorage.setItem('token', response.access_token);
//         localStorage.setItem('user', JSON.stringify(userData));
        
//         // Handle company data
//         if (response.companies) {
//           if (Array.isArray(response.companies)) {
//             // Multiple companies - save first one or handle selection
//             localStorage.setItem('company_id', response.companies[0].id);
//           } else {
//             // Single company
//             localStorage.setItem('company_id', response.companies.id);
//           }
//         }
        
//         setToken(response.access_token);
//         setUser(userData);
        
//         return { success: true };
//       }
//     } catch (error) {
//       console.error('Login error:', error);
//       throw error;
//     }
//   };

//   const logout = async () => {
//     try {
//       await authAPI.logout();
//     } catch (error) {
//       console.error('Logout error:', error);
//     } finally {
//       localStorage.removeItem('token');
//       localStorage.removeItem('user');
//       localStorage.removeItem('company_id');
//       setToken(null);
//       setUser(null);
//     }
//   };

//   const value = {
//     user,
//     token,
//     login,
//     logout,
//     isAuthenticated: !!token
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {!loading && children}
//     </AuthContext.Provider>
//   );
// };