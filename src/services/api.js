import axios from 'axios';

const USE_MOCK = true; // Set to false when API is available

// Mock data for development
const mockUsers = [
  { id: 1, first_name: 'John', last_name: 'Doe', email: 'john@example.com', phone: '1234567890', status: true, role: { title: 'Admin' } },
  { id: 2, first_name: 'Jane', last_name: 'Smith', email: 'jane@example.com', phone: '0987654321', status: false, role: { title: 'User' } }
];

const api = axios.create({
  baseURL: 'http://13.210.33.250/api',
});

// Mock API functions
const mockAPI = {
  login: async (credentials) => {
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
    
    // Accept any email/password for demo
    if (credentials.email && credentials.password) {
      return {
        access_token: 'mock-token-' + Date.now(),
        id: 1,
        first_name: 'Demo',
        last_name: 'User',
        email: credentials.email,
        role: 'Admin',
        companies: { id: 4, name: 'Demo Company' }
      };
    }
    throw new Error('Invalid credentials');
  },
  
  getUsers: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { status: true, data: mockUsers };
  }
};

export const authAPI = {
  login: async (credentials) => {
    if (USE_MOCK) {
      return mockAPI.login(credentials);
    }
    
    const formData = new FormData();
    formData.append('email', credentials.email);
    formData.append('password', credentials.password);
    
    const response = await api.post('/login', formData);
    return response.data;
  }
};

export const usersAPI = {
  getUsers: async () => {
    if (USE_MOCK) {
      return mockAPI.getUsers();
    }
    
    const response = await api.get('/user');
    return response.data;
  }
};

export default api;


// import axios from 'axios';

// const BASE_URL = 'http://13.210.33.250/api';
// const DEFAULT_COMPANY_ID = '4';

// // Create axios instance
// const api = axios.create({
//   baseURL: BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//     'Accept': 'application/json',
//   },
// });

// // Request interceptor to add auth token
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
    
//     const companyId = localStorage.getItem('company_id') || DEFAULT_COMPANY_ID;
//     if (companyId) {
//       config.headers.company_id = companyId;
//     }
    
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // Response interceptor for error handling
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem('token');
//       localStorage.removeItem('company_id');
//       window.location.href = '/login';
//     }
//     return Promise.reject(error);
//   }
// );

// // Auth API
// export const authAPI = {
//   login: async (credentials) => {
//     const formData = new FormData();
//     formData.append('email', credentials.email);
//     formData.append('password', credentials.password);
    
//     const response = await api.post('/login', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   },
  
//   logout: async () => {
//     const response = await api.post('/logout');
//     return response.data;
//   }
// };

// // Users API
// export const usersAPI = {
//   getUsers: async (params = {}) => {
//     const response = await api.get('/user', { params });
//     return response.data;
//   },
  
//   getUser: async (id) => {
//     const response = await api.get(`/user/${id}`);
//     return response.data;
//   },
  
//   createUser: async (userData) => {
//     const formData = new FormData();
//     Object.keys(userData).forEach(key => {
//       if (userData[key] !== null && userData[key] !== undefined) {
//         formData.append(key, userData[key]);
//       }
//     });
    
//     const response = await api.post('/user', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   },
  
//   updateUser: async (id, userData) => {
//     const formData = new FormData();
//     Object.keys(userData).forEach(key => {
//       if (userData[key] !== null && userData[key] !== undefined) {
//         formData.append(key, userData[key]);
//       }
//     });
//     formData.append('_method', 'put');
    
//     const response = await api.post(`/user/${id}`, formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   },
  
//   deleteUser: async (id) => {
//     const response = await api.delete(`/user/${id}`);
//     return response.data;
//   },
  
//   updateUserStatus: async (id, status) => {
//     const formData = new FormData();
//     formData.append('status', status);
    
//     const response = await api.post(`/user/${id}/status`, formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   },
  
//   checkEmailExists: async (email) => {
//     const formData = new FormData();
//     formData.append('email', email);
    
//     const response = await api.post('/user/check-mail-exist', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   }
// };

// // Roles API
// export const rolesAPI = {
//   getRolesDropdown: async (type = 1, id = '') => {
//     const formData = new FormData();
//     formData.append('type', type);
//     if (id) formData.append('id', id);
    
//     const response = await api.post('/role/dropdown', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   },
  
//   getResponsibilities: async () => {
//     const response = await api.get('/user/dropdown-responsibility');
//     return response.data;
//   }
// };

// export default api;






// import axios from 'axios';

// const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://13.210.33.250/api';
// const DEFAULT_COMPANY_ID = process.env.REACT_APP_COMPANY_ID || '4';

// // Create axios instance
// const api = axios.create({
//   baseURL: BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//     'Accept': 'application/json',
//   },
// });

// // Request interceptor to add auth token
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
    
//     const companyId = localStorage.getItem('company_id') || DEFAULT_COMPANY_ID;
//     if (companyId) {
//       config.headers.company_id = companyId;
//     }
    
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // Response interceptor for error handling
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem('token');
//       localStorage.removeItem('company_id');
//       window.location.href = '/login';
//     }
//     return Promise.reject(error);
//   }
// );

// // Auth API
// export const authAPI = {
//   login: async (credentials) => {
//     const formData = new FormData();
//     formData.append('email', credentials.email);
//     formData.append('password', credentials.password);
    
//     const response = await api.post('/login', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   },
  
//   logout: async () => {
//     const response = await api.post('/logout');
//     return response.data;
//   }
// };

// // Users API
// export const usersAPI = {
//   getUsers: async (params = {}) => {
//     const response = await api.get('/user', { params });
//     return response.data;
//   },
  
//   getUser: async (id) => {
//     const response = await api.get(`/user/${id}`);
//     return response.data;
//   },
  
//   createUser: async (userData) => {
//     const formData = new FormData();
//     Object.keys(userData).forEach(key => {
//       if (userData[key] !== null && userData[key] !== undefined) {
//         formData.append(key, userData[key]);
//       }
//     });
    
//     const response = await api.post('/user', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   },
  
//   updateUser: async (id, userData) => {
//     const formData = new FormData();
//     Object.keys(userData).forEach(key => {
//       if (userData[key] !== null && userData[key] !== undefined) {
//         formData.append(key, userData[key]);
//       }
//     });
//     formData.append('_method', 'put');
    
//     const response = await api.post(`/user/${id}`, formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   },
  
//   deleteUser: async (id) => {
//     const response = await api.delete(`/user/${id}`);
//     return response.data;
//   },
  
//   updateUserStatus: async (id, status) => {
//     const formData = new FormData();
//     formData.append('status', status);
    
//     const response = await api.post(`/user/${id}/status`, formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   },
  
//   checkEmailExists: async (email) => {
//     const formData = new FormData();
//     formData.append('email', email);
    
//     const response = await api.post('/user/check-mail-exist', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   }
// };

// // Roles API
// export const rolesAPI = {
//   getRolesDropdown: async (type = 1, id = '') => {
//     const formData = new FormData();
//     formData.append('type', type);
//     if (id) formData.append('id', id);
    
//     const response = await api.post('/role/dropdown', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   },
  
//   getResponsibilities: async () => {
//     const response = await api.get('/user/dropdown-responsibility');
//     return response.data;
//   }
// };

// export default api;

// import axios from 'axios';

// const BASE_URL = 'http://13.210.33.250/api';

// // Create axios instance
// const api = axios.create({
//   baseURL: BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//     'Accept': 'application/json',
//   },
// });

// // Request interceptor to add auth token
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
    
//     const companyId = localStorage.getItem('company_id');
//     if (companyId) {
//       config.headers.company_id = companyId;
//     }
    
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // Response interceptor for error handling
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem('token');
//       localStorage.removeItem('company_id');
//       window.location.href = '/login';
//     }
//     return Promise.reject(error);
//   }
// );

// // Auth API
// export const authAPI = {
//   login: async (credentials) => {
//     const formData = new FormData();
//     formData.append('email', credentials.email);
//     formData.append('password', credentials.password);
    
//     const response = await api.post('/login', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   },
  
//   logout: async () => {
//     const response = await api.post('/logout');
//     return response.data;
//   }
// };

// // Users API
// export const usersAPI = {
//   getUsers: async (params = {}) => {
//     const response = await api.get('/user', { params });
//     return response.data;
//   },
  
//   getUser: async (id) => {
//     const response = await api.get(`/user/${id}`);
//     return response.data;
//   },
  
//   createUser: async (userData) => {
//     const formData = new FormData();
//     Object.keys(userData).forEach(key => {
//       if (userData[key] !== null && userData[key] !== undefined) {
//         formData.append(key, userData[key]);
//       }
//     });
    
//     const response = await api.post('/user', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   },
  
//   updateUser: async (id, userData) => {
//     const formData = new FormData();
//     Object.keys(userData).forEach(key => {
//       if (userData[key] !== null && userData[key] !== undefined) {
//         formData.append(key, userData[key]);
//       }
//     });
//     formData.append('_method', 'put');
    
//     const response = await api.post(`/user/${id}`, formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   },
  
//   deleteUser: async (id) => {
//     const response = await api.delete(`/user/${id}`);
//     return response.data;
//   },
  
//   updateUserStatus: async (id, status) => {
//     const formData = new FormData();
//     formData.append('status', status);
    
//     const response = await api.post(`/user/${id}/status`, formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   },
  
//   checkEmailExists: async (email) => {
//     const formData = new FormData();
//     formData.append('email', email);
    
//     const response = await api.post('/user/check-mail-exist', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   }
// };

// // Roles API
// export const rolesAPI = {
//   getRolesDropdown: async (type = 1, id = '') => {
//     const formData = new FormData();
//     formData.append('type', type);
//     if (id) formData.append('id', id);
    
//     const response = await api.post('/role/dropdown', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//     return response.data;
//   },
  
//   getResponsibilities: async () => {
//     const response = await api.get('/user/dropdown-responsibility');
//     return response.data;
//   }
// };

// export default api;