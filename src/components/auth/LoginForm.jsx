import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const LoginForm = () => {
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rateLimited, setRateLimited] = useState(false);
  
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setRateLimited(false);
    
    try {
      await login({ email, password });
      alert('Login successful! (Mock Mode)');
    } catch (err) {
      console.error('Login error:', err);
      
      if (err.response?.status === 429) {
        setRateLimited(true);
        setError('Too many requests. Please wait 5-10 minutes before trying again.');
      } else {
        setError('Login failed. Try any email/password (Mock Mode)');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundColor: '#f3f4f6'
    }}>
      <div style={{
        maxWidth: '400px',
        width: '100%',
        padding: '2rem',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1rem', fontSize: '2rem' }}>
          Login
        </h2>
        
        <div style={{
          backgroundColor: '#e0f2fe',
          border: '1px solid #81d4fa',
          color: '#0277bd',
          padding: '0.75rem',
          borderRadius: '4px',
          marginBottom: '1rem',
          fontSize: '0.875rem'
        }}>
          <strong>Demo Mode:</strong> Use any email/password to login
        </div>
        
        {error && (
          <div style={{
            backgroundColor: rateLimited ? '#fff3cd' : '#fef2f2',
            border: rateLimited ? '1px solid #ffeaa7' : '1px solid #fecaca',
            color: rateLimited ? '#856404' : '#dc2626',
            padding: '1rem',
            borderRadius: '4px',
            marginBottom: '1rem'
          }}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Email:
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                fontSize: '1rem'
              }}
              required
            />
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Password:
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                fontSize: '1rem'
              }}
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={loading || rateLimited}
            style={{
              width: '100%',
              backgroundColor: loading || rateLimited ? '#9ca3af' : '#2563eb',
              color: 'white',
              padding: '0.75rem',
              border: 'none',
              borderRadius: '4px',
              fontSize: '1rem',
              cursor: loading || rateLimited ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Logging in...' : rateLimited ? 'Rate Limited' : 'Login (Demo)'}
          </button>
        </form>
        
        <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
          <p><strong>Demo Mode Active:</strong></p>
          <p>Enter any email and password to continue</p>
          {rateLimited && (
            <p style={{ color: '#dc2626', marginTop: '0.5rem' }}>
              API is rate limited. Wait 5-10 minutes to try real API again.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginForm;




// import React, { useState } from 'react';
// import { useAuth } from '../../context/AuthContext';

// const LoginForm = () => {
//   const [credentials, setCredentials] = useState({
//     email: 'ishtechdeveloper10@gmail.com',
//     password: 'admin@fmw2023'
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
  
//   const { login } = useAuth();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
    
//     try {
//       await login(credentials);
//       window.location.href = '/users';
//     } catch (err) {
//       setError(err.response?.data?.message || 'Login failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">
//       <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
//         <h2 className="text-center text-3xl font-bold text-gray-900">Sign In</h2>
        
//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
//             {error}
//           </div>
//         )}
        
//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700">Email</label>
//             <input
//               type="email"
//               value={credentials.email}
//               onChange={(e) => setCredentials({...credentials, email: e.target.value})}
//               className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//               required
//             />
//           </div>
          
//           <div>
//             <label className="block text-sm font-medium text-gray-700">Password</label>
//             <input
//               type="password"
//               value={credentials.password}
//               onChange={(e) => setCredentials({...credentials, password: e.target.value})}
//               className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//               required
//             />
//           </div>
          
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50"
//           >
//             {loading ? 'Signing in...' : 'Sign In'}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default LoginForm;





// import React, { useState } from 'react';
// import { Eye, EyeOff, AlertCircle } from 'lucide-react';
// import { useAuth } from '../../context/AuthContext';
// import { validateLogin } from '../../utils/validation';
// import Button from '../common/Button';
// import Input from '../common/Input';
// import toast from 'react-hot-toast';

// const LoginForm = () => {
//   const [credentials, setCredentials] = useState({
//     email: '',
//     password: ''
//   });
//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
  
//   const { login } = useAuth();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setCredentials(prev => ({
//       ...prev,
//       [name]: value
//     }));
    
//     // Clear error when user starts typing
//     if (errors[name]) {
//       setErrors(prev => ({
//         ...prev,
//         [name]: ''
//       }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     const validationErrors = validateLogin(credentials);
//     setErrors(validationErrors);
    
//     if (Object.keys(validationErrors).length > 0) {
//       return;
//     }
    
//     setLoading(true);
    
//     try {
//       await login(credentials);
//       toast.success('Login successful!');
//       window.location.href = '/users';
//     } catch (error) {
//       console.error('Login error:', error);
//       const errorMessage = error.response?.data?.message || 'The login credentials are incorrect.';
//       toast.error(errorMessage);
      
//       // Set general error for invalid credentials
//       if (error.response?.status === 401) {
//         setErrors({
//           general: 'The login credentials are incorrect.'
//         });
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const isFormValid = credentials.email && credentials.password;

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-md w-full space-y-8">
//         <div>
//           <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
//             Sign in to your account
//           </h2>
//         </div>
        
//         <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
//           {errors.general && (
//             <div className="bg-red-50 border border-red-200 rounded-md p-4">
//               <div className="flex">
//                 <AlertCircle className="w-5 h-5 text-red-400" />
//                 <div className="ml-3">
//                   <p className="text-sm text-red-800">{errors.general}</p>
//                 </div>
//               </div>
//             </div>
//           )}
          
//           <Input
//             label="Email Address"
//             name="email"
//             type="email"
//             value={credentials.email}
//             onChange={handleChange}
//             error={errors.email}
//             required
//             autoComplete="email"
//             placeholder="Enter your email"
//           />
          
//           <div className="relative">
//             <Input
//               label="Password"
//               name="password"
//               type={showPassword ? 'text' : 'password'}
//               value={credentials.password}
//               onChange={handleChange}
//               error={errors.password}
//               required
//               autoComplete="current-password"
//               placeholder="Enter your password"
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
//             >
//               {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//             </button>
//           </div>
          
//           <Button
//             type="submit"
//             className="w-full"
//             disabled={!isFormValid}
//             loading={loading}
//           >
//             Sign in
//           </Button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default LoginForm;





// import React, { useState } from 'react';
// import { Eye, EyeOff, AlertCircle } from 'lucide-react';
// import { useAuth } from '../../context/AuthContext';
// import { validateLogin } from '../../utils/validation';
// import Button from '../common/Button';
// import Input from '../common/Input';
// import toast from 'react-hot-toast';

// const LoginForm = () => {
//   const [credentials, setCredentials] = useState({
//     email: '',
//     password: ''
//   });
//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
  
//   const { login } = useAuth();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setCredentials(prev => ({
//       ...prev,
//       [name]: value
//     }));
    
//     // Clear error when user starts typing
//     if (errors[name]) {
//       setErrors(prev => ({
//         ...prev,
//         [name]: ''
//       }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     const validationErrors = validateLogin(credentials);
//     setErrors(validationErrors);
    
//     if (Object.keys(validationErrors).length > 0) {
//       return;
//     }
    
//     setLoading(true);
    
//     try {
//       await login(credentials);
//       toast.success('Login successful!');
//       window.location.href = '/users';
//     } catch (error) {
//       console.error('Login error:', error);
//       const errorMessage = error.response?.data?.message || 'The login credentials are incorrect.';
//       toast.error(errorMessage);
      
//       // Set general error for invalid credentials
//       if (error.response?.status === 401) {
//         setErrors({
//           general: 'The login credentials are incorrect.'
//         });
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const isFormValid = credentials.email && credentials.password;

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-md w-full space-y-8">
//         <div>
//           <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
//             Sign in to your account
//           </h2>
//         </div>
        
//         <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
//           {errors.general && (
//             <div className="bg-red-50 border border-red-200 rounded-md p-4">
//               <div className="flex">
//                 <AlertCircle className="w-5 h-5 text-red-400" />
//                 <div className="ml-3">
//                   <p className="text-sm text-red-800">{errors.general}</p>
//                 </div>
//               </div>
//             </div>
//           )}
          
//           <Input
//             label="Email Address"
//             name="email"
//             type="email"
//             value={credentials.email}
//             onChange={handleChange}
//             error={errors.email}
//             required
//             autoComplete="email"
//             placeholder="Enter your email"
//           />
          
//           <div className="relative">
//             <Input
//               label="Password"
//               name="password"
//               type={showPassword ? 'text' : 'password'}
//               value={credentials.password}
//               onChange={handleChange}
//               error={errors.password}
//               required
//               autoComplete="current-password"
//               placeholder="Enter your password"
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
//             >
//               {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//             </button>
//           </div>
          
//           <Button
//             type="submit"
//             className="w-full"
//             disabled={!isFormValid}
//             loading={loading}
//           >
//             Sign in
//           </Button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default LoginForm;