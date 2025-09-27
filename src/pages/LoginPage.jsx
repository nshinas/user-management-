import React, { useState } from 'react';
import { authAPI } from '../../services/api';

const LoginTest = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const testCredentials = [
    { email: 'reactdev@gmail.com', password: '12345678', label: 'PDF Credentials' },
    { email: 'ishtechdeveloper10@gmail.com', password: 'admin@fmw2023', label: 'Postman Credentials' },
    { email: 'ishtechdeveloper8@gmail.com', password: 'admin@fmw2023', label: 'Alt Postman Credentials' },
    { email: 'admin2@gmail.com', password: '12345678', label: 'Admin User' },
    { email: 'owner2@gmail.com', password: '12345678', label: 'Owner User' }
  ];

  const testLogin = async (credentials) => {
    setLoading(true);
    try {
      console.log('Testing login with:', credentials.email);
      const response = await authAPI.login(credentials);
      console.log('Login response:', response);
      
      setResults(prev => [...prev, {
        ...credentials,
        status: 'SUCCESS',
        response: JSON.stringify(response, null, 2)
      }]);
    } catch (error) {
      console.error('Login failed:', error);
      setResults(prev => [...prev, {
        ...credentials,
        status: 'FAILED',
        error: error.response?.data?.message || error.message
      }]);
    }
    setLoading(false);
  };

  const testAllCredentials = async () => {
    setResults([]);
    for (const creds of testCredentials) {
      await testLogin(creds);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second between requests
    }
  };

  const testApiConnection = async () => {
    try {
      const response = await fetch('http://13.210.33.250/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ test: true })
      });
      console.log('API Connection Test:', response.status);
      setResults(prev => [...prev, {
        label: 'API Connection Test',
        status: response.ok ? 'SUCCESS' : 'FAILED',
        response: `Status: ${response.status} ${response.statusText}`
      }]);
    } catch (error) {
      console.error('API Connection failed:', error);
      setResults(prev => [...prev, {
        label: 'API Connection Test',
        status: 'FAILED',
        error: error.message
      }]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Login Credentials Test</h1>
      
      <div className="space-y-4 mb-6">
        <button
          onClick={testApiConnection}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          Test API Connection
        </button>
        
        <button
          onClick={testAllCredentials}
          disabled={loading}
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 disabled:opacity-50 ml-4"
        >
          Test All Credentials
        </button>

        {loading && <div className="text-blue-600">Testing...</div>}
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Individual Tests:</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testCredentials.map((creds, index) => (
            <div key={index} className="border rounded-lg p-4">
              <h3 className="font-semibold">{creds.label}</h3>
              <p className="text-sm text-gray-600">{creds.email}</p>
              <button
                onClick={() => testLogin(creds)}
                disabled={loading}
                className="mt-2 bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700 disabled:opacity-50"
              >
                Test Login
              </button>
            </div>
          ))}
        </div>
      </div>

      {results.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-4">Test Results:</h2>
          <div className="space-y-4">
            {results.map((result, index) => (
              <div
                key={index}
                className={`border rounded-lg p-4 ${
                  result.status === 'SUCCESS' ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{result.label}</h3>
                    {result.email && <p className="text-sm">{result.email}</p>}
                  </div>
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      result.status === 'SUCCESS'
                        ? 'bg-green-200 text-green-800'
                        : 'bg-red-200 text-red-800'
                    }`}
                  >
                    {result.status}
                  </span>
                </div>
                {result.error && (
                  <div className="mt-2 text-red-700 text-sm">
                    <strong>Error:</strong> {result.error}
                  </div>
                )}
                {result.response && (
                  <div className="mt-2">
                    <strong>Response:</strong>
                    <pre className="mt-1 text-xs bg-gray-100 p-2 rounded overflow-x-auto">
                      {result.response}
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h3 className="font-semibold text-yellow-800">Instructions:</h3>
        <ul className="mt-2 text-sm text-yellow-700 space-y-1">
          <li>1. First test API connection to ensure the server is reachable</li>
          <li>2. Try individual login credentials to find which ones work</li>
          <li>3. Check the browser console (F12) for detailed error messages</li>
          <li>4. If none work, contact your backend developer for correct credentials</li>
        </ul>
      </div>
    </div>
  );
};

export default LoginTest;





// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import LoginForm from '../components/auth/LoginForm';

// const LoginPage = () => {
//   const { isAuthenticated } = useAuth();

//   if (isAuthenticated) {
//     return <Navigate to="/users" replace />;
//   }

//   return <LoginForm />;
// };

// export default LoginPage;

// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import LoginForm from '../components/auth/LoginForm';

// const LoginPage = () => {
//   const { isAuthenticated } = useAuth();

//   if (isAuthenticated) {
//     return <Navigate to="/users" replace />;
//   }

//   return <LoginForm />;
// };

// export default LoginPage;