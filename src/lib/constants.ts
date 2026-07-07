// Global constants for the Smart Bharat digital platform

export const BHARAT_CONSTANTS = {
  API_ENDPOINTS: {
    CHAT: '/api/chat',
    OCR: '/api/ocr',
    COMPLAINT_ANALYZE: '/api/complaint-analyze',
    SCHEME_RECOMMEND: '/api/scheme-recommend',
  },
  
  CIVIC_DEPARTMENTS: [
    'Municipal Corporation',
    'Public Works Department (PWD)',
    'Electricity Distribution Company (DISCOM)',
    'Water Supply & Sewerage Board',
    'Traffic Police Division',
    'Department of Health & Sanitation',
    'Department of Social Welfare',
    'Agriculture Extension Office',
  ],

  COMPLAINT_CATEGORIES: [
    'Road Damage',
    'Garbage & Dumping',
    'Drainage & Sewage Leakage',
    'Water Supply Pipeline Burst',
    'Electricity / Power Outage',
    'Broken Street Light',
    'Traffic Signal Malfunction',
    'Illegal Construction',
    'Air or Noise Pollution',
    'Stray Animal Hazard',
  ],

  MAX_UPLOAD_SIZE_BYTES: 10 * 1024 * 1024, // 10MB
  SUPPORTED_IMAGE_MIME_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  SUPPORTED_DOC_MIME_TYPES: ['application/pdf', 'image/jpeg', 'image/png'],

  SUPPORT_HOTLINE: '1800-111-4000',
  SUPPORT_EMAIL: 'support.bharat@gov.in',
  DIGILOCKER_SUPPORT_LINK: 'https://digilocker.gov.in',
  
  STATES_LIST: [
    'Maharashtra',
    'Delhi',
    'Tamil Nadu',
    'Uttar Pradesh',
    'Karnataka',
    'Gujarat',
    'Rajasthan',
    'West Bengal',
    'Madhya Pradesh',
    'Bihar',
    'Punjab',
    'Kerala'
  ],

  OCCUPATIONS: [
    'Farmer',
    'Student',
    'Salaried Employee',
    'Self-employed / Business Owner',
    'Unemployed',
    'Retired / Senior Citizen',
    'Artisan / Craftsman'
  ],

  EDUCATION_LEVELS: [
    'Primary Education',
    'Secondary (Class 10)',
    'Higher Secondary (Class 12)',
    'Undergraduate / Degree',
    'Postgraduate / Ph.D.',
    'No Formal Education'
  ],

  DEFAULT_PROFILE: {
    age: 28,
    occupation: 'Student',
    income: 180000,
    state: 'Maharashtra',
    district: 'Mumbai City',
    category: 'General',
    education: 'Undergraduate / Degree',
    isFarmer: false,
    isStudent: true,
    isSenior: false,
    isBusinessOwner: false,
    gender: 'Male',
    isDisabled: false
  }
};
