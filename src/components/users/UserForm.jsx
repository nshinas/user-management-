import React, { useState, useEffect } from 'react';
import { Upload, X, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usersAPI, rolesAPI } from '../../services/api';
import { validateUserForm } from '../../utils/validation';
import Button from '../common/Button';
import Input from '../common/Input';
import toast from 'react-hot-toast';

const UserForm = ({ userId, mode = 'create' }) => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    title: '',
    initials: '',
    role: '',
    user_picture: null,
    overwite_data: 1,
    responsibilities: []
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [roles, setRoles] = useState([]);
  const [responsibilities, setResponsibilities] = useState([]);
  const [selectedResponsibilities, setSelectedResponsibilities] = useState([]);
  const [imagePreview, setImagePreview] = useState(null);
  const [emailExists, setEmailExists] = useState(false);
  const [checkingEmail, setCheckingEmail] = useState(false);

  // Load initial data
  useEffect(() => {
    loadRoles();
    loadResponsibilities();
    
    if (userId && mode === 'edit') {
      loadUserData();
    }
  }, [userId, mode]);

  const loadRoles = async () => {
    try {
      const response = await rolesAPI.getRolesDropdown(1);
      if (response.status && response.data) {
        const allRoles = [];
        
        // Add owner and admin roles
        if (response.data.owner) {
          allRoles.push({ id: response.data.owner, title: 'Owner' });
        }
        if (response.data.admin) {
          allRoles.push({ id: response.data.admin, title: 'Admin' });
        }
        
        // Add other roles
        if (response.data.other_roles) {
          allRoles.push(...response.data.other_roles);
        }
        
        setRoles(allRoles);
      }
    } catch (error) {
      console.error('Failed to load roles:', error);
      toast.error('Failed to load roles');
    }
  };

  const loadResponsibilities = async () => {
    try {
      const response = await rolesAPI.getResponsibilities();
      setResponsibilities(response || []);
    } catch (error) {
      console.error('Failed to load responsibilities:', error);
    }
  };

  const loadUserData = async () => {
    try {
      setLoading(true);
      const response = await usersAPI.getUser(userId);
      
      if (response.status && response.data) {
        const user = response.data;
        setFormData({
          name: `${user.first_name || ''} ${user.last_name || ''}`.trim(),
          email: user.email || '',
          phone: user.phone || '',
          title: user.title || '',
          initials: user.initials || '',
          role: user.role?.id || '',
          user_picture: null,
          overwite_data: 1,
          responsibilities: []
        });
        
        if (user.profile_image_url && user.profile_image_url.includes('storage')) {
          setImagePreview(user.profile_image_url);
        }
      }
    } catch (error) {
      console.error('Failed to load user data:', error);
      toast.error('Failed to load user data');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    // Check email existence when email changes
    if (name === 'email' && value && mode === 'create') {
      checkEmailExists(value);
    }
  };

  const checkEmailExists = async (email) => {
    try {
      setCheckingEmail(true);
      const response = await usersAPI.checkEmailExists(email);
      
      if (response.status && response.exists) {
        setEmailExists(true);
        setErrors(prev => ({
          ...prev,
          email: 'Email already exists'
        }));
      } else {
        setEmailExists(false);
        setErrors(prev => ({
          ...prev,
          email: ''
        }));
      }
    } catch (error) {
      console.error('Failed to check email:', error);
    } finally {
      setCheckingEmail(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        toast.error('Please select a valid image file (JPEG, PNG, GIF)');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      
      setFormData(prev => ({
        ...prev,
        user_picture: file
      }));
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setFormData(prev => ({
      ...prev,
      user_picture: null
    }));
    setImagePreview(null);
  };

  const handleResponsibilityChange = (responsibilityId) => {
    setSelectedResponsibilities(prev => {
      const isSelected = prev.includes(responsibilityId);
      let newSelection;
      
      if (isSelected) {
        newSelection = prev.filter(id => id !== responsibilityId);
      } else {
        newSelection = [...prev, responsibilityId];
      }
      
      setFormData(prevForm => ({
        ...prevForm,
        responsibilities: newSelection
      }));
      
      return newSelection;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateUserForm(formData);
    
    // Add responsibility validation
    if (selectedResponsibilities.length === 0) {
      validationErrors.responsibilities = 'At least one responsibility is required';
    }
    
    setErrors(validationErrors);
    
    if (Object.keys(validationErrors).length > 0 || emailExists) {
      return;
    }
    
    setLoading(true);
    
    try {
      const submitData = {
        ...formData,
        responsibilities: JSON.stringify(selectedResponsibilities)
      };
      
      if (mode === 'edit' && userId) {
        await usersAPI.updateUser(userId, submitData);
        toast.success('User updated successfully!');
      } else {
        await usersAPI.createUser(submitData);
        toast.success('User created successfully!');
      }
      
      navigate('/users');
    } catch (error) {
      console.error('Failed to save user:', error);
      const errorMessage = error.response?.data?.message || `Failed to ${mode === 'edit' ? 'update' : 'create'} user`;
      toast.error(errorMessage);
      
      // Handle validation errors from backend
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      }
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = () => {
    return (
      formData.name &&
      formData.email &&
      formData.role &&
      selectedResponsibilities.length > 0 &&
      !emailExists &&
      !checkingEmail
    );
  };

  if (loading && mode === 'edit') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading user data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <button
            onClick={() => navigate('/users')}
            className="flex items-center text-blue-600 hover:text-blue-800"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Users
          </button>
        </div>

        <div className="bg-white shadow-sm rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">
              {mode === 'edit' ? 'Edit User' : 'Add New User'}
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Profile Image */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Profile preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-2xl text-gray-400">
                      {formData.initials || formData.name?.[0] || '?'}
                    </div>
                  )}
                </div>
                
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  <label
                    htmlFor="image-upload"
                    className="bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700 transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                  </label>
                  
                  {imagePreview && (
                    <button
                      type="button"
                      onClick={removeImage}
                      className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                required
                placeholder="Enter full name"
              />

              <div>
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  required
                  placeholder="Enter email address"
                />
                {checkingEmail && (
                  <p className="text-xs text-blue-600 mt-1">Checking email availability...</p>
                )}
              </div>

              <Input
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
                placeholder="Enter phone number"
              />

              <Input
                label="Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                error={errors.title}
                placeholder="Enter job title"
              />

              <Input
                label="Initials"
                name="initials"
                value={formData.initials}
                onChange={handleChange}
                error={errors.initials}
                placeholder="Enter initials"
                maxLength="3"
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role <span className="text-red-500">*</span>
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className={`form-input ${errors.role ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
                  required
                >
                  <option value="">Select a role</option>
                  {roles.map(role => (
                    <option key={role.id} value={role.id}>
                      {role.title}
                    </option>
                  ))}
                </select>
                {errors.role && (
                  <p className="form-error">{errors.role}</p>
                )}
              </div>
            </div>

            {/* Responsibilities */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Responsibilities <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {responsibilities.map(responsibility => (
                  <label
                    key={responsibility.id}
                    className="flex items-center space-x-2 p-2 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedResponsibilities.includes(responsibility.id)}
                      onChange={() => handleResponsibilityChange(responsibility.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{responsibility.title}</span>
                  </label>
                ))}
              </div>
              {errors.responsibilities && (
                <p className="form-error">{errors.responsibilities}</p>
              )}
            </div>

            <div className="flex justify-end space-x-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate('/users')}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                loading={loading}
                disabled={!isFormValid()}
              >
                {mode === 'edit' ? 'Update User' : 'Save User'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserForm;

// import React, { useState, useEffect } from 'react';
// import { Upload, X, ArrowLeft } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import { usersAPI, rolesAPI } from '../../services/api';
// import { validateUserForm } from '../../utils/validation';
// import Button from '../common/Button';
// import Input from '../common/Input';
// import toast from 'react-hot-toast';

// const UserForm = ({ userId, mode = 'create' }) => {
//   const navigate = useNavigate();
  
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     title: '',
//     initials: '',
//     role: '',
//     user_picture: null,
//     overwite_data: 1,
//     responsibilities: []
//   });
  
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [roles, setRoles] = useState([]);
//   const [responsibilities, setResponsibilities] = useState([]);
//   const [selectedResponsibilities, setSelectedResponsibilities] = useState([]);
//   const [imagePreview, setImagePreview] = useState(null);
//   const [emailExists, setEmailExists] = useState(false);
//   const [checkingEmail, setCheckingEmail] = useState(false);

//   // Load initial data
//   useEffect(() => {
//     loadRoles();
//     loadResponsibilities();
    
//     if (userId && mode === 'edit') {
//       loadUserData();
//     }
//   }, [userId, mode]);

//   const loadRoles = async () => {
//     try {
//       const response = await rolesAPI.getRolesDropdown(1);
//       if (response.status && response.data) {
//         const allRoles = [];
        
//         // Add owner and admin roles
//         if (response.data.owner) {
//           allRoles.push({ id: response.data.owner, title: 'Owner' });
//         }
//         if (response.data.admin) {
//           allRoles.push({ id: response.data.admin, title: 'Admin' });
//         }
        
//         // Add other roles
//         if (response.data.other_roles) {
//           allRoles.push(...response.data.other_roles);
//         }
        
//         setRoles(allRoles);
//       }
//     } catch (error) {
//       console.error('Failed to load roles:', error);
//       toast.error('Failed to load roles');
//     }
//   };

//   const loadResponsibilities = async () => {
//     try {
//       const response = await rolesAPI.getResponsibilities();
//       setResponsibilities(response || []);
//     } catch (error) {
//       console.error('Failed to load responsibilities:', error);
//     }
//   };

//   const loadUserData = async () => {
//     try {
//       setLoading(true);
//       const response = await usersAPI.getUser(userId);
      
//       if (response.status && response.data) {
//         const user = response.data;
//         setFormData({
//           name: `${user.first_name || ''} ${user.last_name || ''}`.trim(),
//           email: user.email || '',
//           phone: user.phone || '',
//           title: user.title || '',
//           initials: user.initials || '',
//           role: user.role?.id || '',
//           user_picture: null,
//           overwite_data: 1,
//           responsibilities: []
//         });
        
//         if (user.profile_image_url && user.profile_image_url.includes('storage')) {
//           setImagePreview(user.profile_image_url);
//         }
//       }
//     } catch (error) {
//       console.error('Failed to load user data:', error);
//       toast.error('Failed to load user data');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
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
    
//     // Check email existence when email changes
//     if (name === 'email' && value && mode === 'create') {
//       checkEmailExists(value);
//     }
//   };

//   const checkEmailExists = async (email) => {
//     try {
//       setCheckingEmail(true);
//       const response = await usersAPI.checkEmailExists(email);
      
//       if (response.status && response.exists) {
//         setEmailExists(true);
//         setErrors(prev => ({
//           ...prev,
//           email: 'Email already exists'
//         }));
//       } else {
//         setEmailExists(false);
//         setErrors(prev => ({
//           ...prev,
//           email: ''
//         }));
//       }
//     } catch (error) {
//       console.error('Failed to check email:', error);
//     } finally {
//       setCheckingEmail(false);
//     }
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       // Validate file type
//       const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
//       if (!allowedTypes.includes(file.type)) {
//         toast.error('Please select a valid image file (JPEG, PNG, GIF)');
//         return;
//       }
      
//       // Validate file size (max 5MB)
//       if (file.size > 5 * 1024 * 1024) {
//         toast.error('Image size should be less than 5MB');
//         return;
//       }
      
//       setFormData(prev => ({
//         ...prev,
//         user_picture: file
//       }));
      
//       // Create preview
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         setImagePreview(e.target.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const removeImage = () => {
//     setFormData(prev => ({
//       ...prev,
//       user_picture: null
//     }));
//     setImagePreview(null);
//   };

//   const handleResponsibilityChange = (responsibilityId) => {
//     setSelectedResponsibilities(prev => {
//       const isSelected = prev.includes(responsibilityId);
//       let newSelection;
      
//       if (isSelected) {
//         newSelection = prev.filter(id => id !== responsibilityId);
//       } else {
//         newSelection = [...prev, responsibilityId];
//       }
      
//       setFormData(prevForm => ({
//         ...prevForm,
//         responsibilities: newSelection
//       }));
      
//       return newSelection;
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     const validationErrors = validateUserForm(formData);
    
//     // Add responsibility validation
//     if (selectedResponsibilities.length === 0) {
//       validationErrors.responsibilities = 'At least one responsibility is required';
//     }
    
//     setErrors(validationErrors);
    
//     if (Object.keys(validationErrors).length > 0 || emailExists) {
//       return;
//     }
    
//     setLoading(true);
    
//     try {
//       const submitData = {
//         ...formData,
//         responsibilities: JSON.stringify(selectedResponsibilities)
//       };
      
//       if (mode === 'edit' && userId) {
//         await usersAPI.updateUser(userId, submitData);
//         toast.success('User updated successfully!');
//       } else {
//         await usersAPI.createUser(submitData);
//         toast.success('User created successfully!');
//       }
      
//       navigate('/users');
//     } catch (error) {
//       console.error('Failed to save user:', error);
//       const errorMessage = error.response?.data?.message || `Failed to ${mode === 'edit' ? 'update' : 'create'} user`;
//       toast.error(errorMessage);
      
//       // Handle validation errors from backend
//       if (error.response?.data?.errors) {
//         setErrors(error.response.data.errors);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const isFormValid = () => {
//     return (
//       formData.name &&
//       formData.email &&
//       formData.role &&
//       selectedResponsibilities.length > 0 &&
//       !emailExists &&
//       !checkingEmail
//     );
//   };

//   if (loading && mode === 'edit') {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading user data...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="mb-6">
//           <button
//             onClick={() => navigate('/users')}
//             className="flex items-center text-blue-600 hover:text-blue-800"
//           >
//             <ArrowLeft className="w-4 h-4 mr-2" />
//             Back to Users
//           </button>
//         </div>

//         <div className="bg-white shadow-sm rounded-lg">
//           <div className="px-6 py-4 border-b border-gray-200">
//             <h1 className="text-2xl font-bold text-gray-900">
//               {mode === 'edit' ? 'Edit User' : 'Add New User'}
//             </h1>
//           </div>

//           <form onSubmit={handleSubmit} className="p-6 space-y-6">
//             {/* Profile Image */}
//             <div className="flex justify-center">
//               <div className="relative">
//                 <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
//                   {imagePreview ? (
//                     <img
//                       src={imagePreview}
//                       alt="Profile preview"
//                       className="w-full h-full object-cover"
//                     />
//                   ) : (
//                     <div className="text-2xl text-gray-400">
//                       {formData.initials || formData.name?.[0] || '?'}
//                     </div>
//                   )}
//                 </div>
                
//                 <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
//                   <label
//                     htmlFor="image-upload"
//                     className="bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700 transition-colors"
//                   >
//                     <Upload className="w-4 h-4" />
//                   </label>
                  
//                   {imagePreview && (
//                     <button
//                       type="button"
//                       onClick={removeImage}
//                       className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
//                     >
//                       <X className="w-4 h-4" />
//                     </button>
//                   )}
//                 </div>
                
//                 <input
//                   id="image-upload"
//                   type="file"
//                   accept="image/*"
//                   onChange={handleImageChange}
//                   className="hidden"
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <Input
//                 label="Name"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 error={errors.name}
//                 required
//                 placeholder="Enter full name"
//               />

//               <div>
//                 <Input
//                   label="Email"
//                   name="email"
//                   type="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   error={errors.email}
//                   required
//                   placeholder="Enter email address"
//                 />
//                 {checkingEmail && (
//                   <p className="text-xs text-blue-600 mt-1">Checking email availability...</p>
//                 )}
//               </div>

//               <Input
//                 label="Phone"
//                 name="phone"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 error={errors.phone}
//                 placeholder="Enter phone number"
//               />

//               <Input
//                 label="Title"
//                 name="title"
//                 value={formData.title}
//                 onChange={handleChange}
//                 error={errors.title}
//                 placeholder="Enter job title"
//               />

//               <Input
//                 label="Initials"
//                 name="initials"
//                 value={formData.initials}
//                 onChange={handleChange}
//                 error={errors.initials}
//                 placeholder="Enter initials"
//                 maxLength="3"
//               />

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Role <span className="text-red-500">*</span>
//                 </label>
//                 <select
//                   name="role"
//                   value={formData.role}
//                   onChange={handleChange}
//                   className={`form-input ${errors.role ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
//                   required
//                 >
//                   <option value="">Select a role</option>
//                   {roles.map(role => (
//                     <option key={role.id} value={role.id}>
//                       {role.title}
//                     </option>
//                   ))}
//                 </select>
//                 {errors.role && (
//                   <p className="form-error">{errors.role}</p>
//                 )}
//               </div>
//             </div>

//             {/* Responsibilities */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-3">
//                 Responsibilities <span className="text-red-500">*</span>
//               </label>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                 {responsibilities.map(responsibility => (
//                   <label
//                     key={responsibility.id}
//                     className="flex items-center space-x-2 p-2 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer"
//                   >
//                     <input
//                       type="checkbox"
//                       checked={selectedResponsibilities.includes(responsibility.id)}
//                       onChange={() => handleResponsibilityChange(responsibility.id)}
//                       className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
//                     />
//                     <span className="text-sm text-gray-700">{responsibility.title}</span>
//                   </label>
//                 ))}
//               </div>
//               {errors.responsibilities && (
//                 <p className="form-error">{errors.responsibilities}</p>
//               )}
//             </div>

//             <div className="flex justify-end space-x-4">
//               <Button
//                 type="button"
//                 variant="secondary"
//                 onClick={() => navigate('/users')}
//               >
//                 Cancel
//               </Button>
//               <Button
//                 type="submit"
//                 loading={loading}
//                 disabled={!isFormValid()}
//               >
//                 {mode === 'edit' ? 'Update User' : 'Save User'}
//               </Button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserForm;