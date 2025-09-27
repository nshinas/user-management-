export const formatUserName = (user) => {
  if (!user) return '';
  return `${user.first_name || ''} ${user.last_name || ''}`.trim();
};

export const getInitials = (user) => {
  if (user.initials) return user.initials;
  const firstName = user.first_name || '';
  const lastName = user.last_name || '';
  return `${firstName[0] || ''}${lastName[0] || ''}`.toUpperCase();
};

export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const isImageFile = (file) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
  return allowedTypes.includes(file.type);
};

export const validateImageFile = (file) => {
  const maxSize = 5 * 1024 * 1024; // 5MB
  
  if (!isImageFile(file)) {
    return 'Please select a valid image file (JPEG, PNG, GIF)';
  }
  
  if (file.size > maxSize) {
    return 'Image size should be less than 5MB';
  }
  
  return null;
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};