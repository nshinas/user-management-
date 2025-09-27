// Email validation
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Phone validation
export const validatePhone = (phone) => {
  const phoneRegex = /^[0-9]{10,15}$/;
  return phoneRegex.test(phone);
};

// Form validation
export const validateUserForm = (formData) => {
  const errors = {};
  
  // Name validation
  if (!formData.name?.trim()) {
    errors.name = 'Name is required';
  }
  
  // Email validation
  if (!formData.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }
  
  // Role validation
  if (!formData.role) {
    errors.role = 'Role is required';
  }
  
  // Phone validation (optional but if provided should be valid)
  if (formData.phone && !validatePhone(formData.phone)) {
    errors.phone = 'Phone number must contain only digits (10-15 digits)';
  }
  
  return errors;
};

// Login validation
export const validateLogin = (credentials) => {
  const errors = {};
  
  if (!credentials.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!validateEmail(credentials.email)) {
    errors.email = 'Please enter a valid email address';
  }
  
  if (!credentials.password?.trim()) {
    errors.password = 'Password is required';
  }
  
  return errors;
};