export const USER_STATUS = {
  ACTIVE: 1,
  INACTIVE: 0
};

export const USER_ROLES = {
  OWNER: 2,
  ADMIN: 3,
  USER: 5
};

export const VALIDATION_MESSAGES = {
  REQUIRED: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PHONE: 'Phone number must contain only digits (10-15 digits)',
  EMAIL_EXISTS: 'Email already exists',
  MIN_RESPONSIBILITIES: 'At least one responsibility is required'
};

export const API_ENDPOINTS = {
  LOGIN: '/login',
  LOGOUT: '/logout',
  USERS: '/user',
  USER_STATUS: (id) => `/user/${id}/status`,
  USER_DELETE_IMAGE: (id) => `/user/${id}/image`,
  CHECK_EMAIL: '/user/check-mail-exist',
  ROLES_DROPDOWN: '/role/dropdown',
  RESPONSIBILITIES: '/user/dropdown-responsibility'
};