import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LoginForm from './components/auth/LoginForm';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={<LoginForm />} />
            <Route path="/users" element={<div>Users page will go here</div>} />
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;




// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { Toaster } from 'react-hot-toast';
// import { AuthProvider } from './context/AuthContext';
// import ErrorBoundary from './components/common/ErrorBoundary';
// import ProtectedRoute from './components/common/ProtectedRoute';
// import Layout from './components/layout/Layout';
// import LoginPage from './pages/LoginPage';
// import UserListPage from './pages/UserListPage';
// import UserFormPage from './pages/UserFormPage';

// function App() {
//   return (
//     <ErrorBoundary>
//       <AuthProvider>
//         <Router>
//           <div className="App">
//             <Routes>
//               {/* Public routes */}
//               <Route path="/login" element={<LoginPage />} />
              
//               {/* Protected routes */}
//               <Route
//                 path="/users"
//                 element={
//                   <ProtectedRoute>
//                     <Layout>
//                       <UserListPage />
//                     </Layout>
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/users/create"
//                 element={
//                   <ProtectedRoute>
//                     <Layout>
//                       <UserFormPage />
//                     </Layout>
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/users/edit/:id"
//                 element={
//                   <ProtectedRoute>
//                     <Layout>
//                       <UserFormPage />
//                     </Layout>
//                   </ProtectedRoute>
//                 }
//               />
              
//               {/* Redirect root to users page */}
//               <Route path="/" element={<Navigate to="/users" replace />} />
              
//               {/* Catch all route */}
//               <Route path="*" element={<Navigate to="/users" replace />} />
//             </Routes>
            
//             {/* Toast notifications */}
//             <Toaster
//               position="top-right"
//               toastOptions={{
//                 duration: 4000,
//                 style: {
//                   background: '#363636',
//                   color: '#fff',
//                 },
//                 success: {
//                   duration: 3000,
//                   iconTheme: {
//                     primary: '#4ade80',
//                     secondary: '#fff',
//                   },
//                 },
//                 error: {
//                   duration: 4000,
//                   iconTheme: {
//                     primary: '#ef4444',
//                     secondary: '#fff',
//                   },
//                 },
//               }}
//             />
//           </div>
//         </Router>
//       </AuthProvider>
//     </ErrorBoundary>
//   );
// }

// export default App;



// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { Toaster } from 'react-hot-toast';
// import { AuthProvider } from './context/AuthContext';
// import ProtectedRoute from './components/common/ProtectedRoute';
// import Layout from './components/layout/Layout';
// import LoginPage from './pages/LoginPage';
// import UserListPage from './pages/UserListPage';
// import UserFormPage from './pages/UserFormPage';

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <div className="App">
//           <Routes>
//             {/* Public routes */}
//             <Route path="/login" element={<LoginPage />} />
            
//             {/* Protected routes */}
//             <Route
//               path="/users"
//               element={
//                 <ProtectedRoute>
//                   <Layout>
//                     <UserListPage />
//                   </Layout>
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/users/create"
//               element={
//                 <ProtectedRoute>
//                   <Layout>
//                     <UserFormPage />
//                   </Layout>
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/users/edit/:id"
//               element={
//                 <ProtectedRoute>
//                   <Layout>
//                     <UserFormPage />
//                   </Layout>
//                 </ProtectedRoute>
//               }
//             />
            
//             {/* Redirect root to users page */}
//             <Route path="/" element={<Navigate to="/users" replace />} />
            
//             {/* Catch all route */}
//             <Route path="*" element={<Navigate to="/users" replace />} />
//           </Routes>
          
//           {/* Toast notifications */}
//           <Toaster
//             position="top-right"
//             toastOptions={{
//               duration: 4000,
//               style: {
//                 background: '#363636',
//                 color: '#fff',
//               },
//               success: {
//                 duration: 3000,
//                 iconTheme: {
//                   primary: '#4ade80',
//                   secondary: '#fff',
//                 },
//               },
//               error: {
//                 duration: 4000,
//                 iconTheme: {
//                   primary: '#ef4444',
//                   secondary: '#fff',
//                 },
//               },
//             }}
//           />
//         </div>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;



// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { Toaster } from 'react-hot-toast';
// import { AuthProvider } from './context/AuthContext';
// import ProtectedRoute from './components/common/ProtectedRoute';
// import Layout from './components/layout/Layout';
// import LoginPage from './pages/LoginPage';
// import UserListPage from './pages/UserListPage';
// import UserFormPage from './pages/UserFormPage';

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <div className="App">
//           <Routes>
//             {/* Public routes */}
//             <Route path="/login" element={<LoginPage />} />
            
//             {/* Protected routes */}
//             <Route
//               path="/users"
//               element={
//                 <ProtectedRoute>
//                   <Layout>
//                     <UserListPage />
//                   </Layout>
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/users/create"
//               element={
//                 <ProtectedRoute>
//                   <Layout>
//                     <UserFormPage />
//                   </Layout>
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/users/edit/:id"
//               element={
//                 <ProtectedRoute>
//                   <Layout>
//                     <UserFormPage />
//                   </Layout>
//                 </ProtectedRoute>
//               }
//             />
            
//             {/* Redirect root to users page */}
//             <Route path="/" element={<Navigate to="/users" replace />} />
            
//             {/* Catch all route */}
//             <Route path="*" element={<Navigate to="/users" replace />} />
//           </Routes>
          
//           {/* Toast notifications */}
//           <Toaster
//             position="top-right"
//             toastOptions={{
//               duration: 4000,
//               style: {
//                 background: '#363636',
//                 color: '#fff',
//               },
//               success: {
//                 duration: 3000,
//                 iconTheme: {
//                   primary: '#4ade80',
//                   secondary: '#fff',
//                 },
//               },
//               error: {
//                 duration: 4000,
//                 iconTheme: {
//                   primary: '#ef4444',
//                   secondary: '#fff',
//                 },
//               },
//             }}
//           />
//         </div>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;