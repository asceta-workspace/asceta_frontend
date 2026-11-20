import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  // Automatically remove Content-Type if sending FormData so Axios/browser sets boundary
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type'];
    delete config.headers['content-type'];
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle network errors
    if (!error.response) {
      // Network error or server not reachable
      if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
        console.error('Network error:', {
          message: error.message,
          code: error.code,
          baseURL: API_URL,
          url: error.config?.url,
        });
        error.message = 'Failed to fetch. Please check if the backend server is running.';
      }
    }
    
    // Handle 401 errors
    if (error.response?.status === 401) {
      const token = localStorage.getItem('token');
      const isMockToken = token === 'mock-jwt-token';
      const isLoginRequest = error.config?.url?.includes('/auth/login');

      if (!isMockToken && !isLoginRequest) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/student/login';
      }
    }
    
    return Promise.reject(error);
  }
);

export interface CollegeDepartment {
  id: number;
  name: string;
  slug: string;
}

export interface AdmissionRequirement {
  title: string;
  content: string;
}

export interface CurriculumLevel {
  level: string;
  first_semester: string;
  second_semester: string;
}

export interface DepartmentDetail {
  id: number;
  college_id: number;
  name: string;
  slug: string;
  about: string;
  photo: string | null;
  hod_name: string | null;
  hod_photo: string | null;
  hod_about: string | null;
  adm_requirements: AdmissionRequirement[] | null;
  dept_curriculum: CurriculumLevel[] | null;
  staff_profiles: string | null;
  college: { id: number; name: string; slug: string } | null;
}

export interface CollegeDetail {
  id: number;
  name: string;
  about: string;
  photo: string | null;
  dean_name: string | null;
  dean_photo: string | null;
  dean_about: string | null;
  departments: CollegeDepartment[];
}

export const getColleges = () =>
  api.get<{ id: number; name: string; slug: string }[]>('/colleges');

export const getCollege = (id: string | number) =>
  api.get<CollegeDetail>(`/colleges/${id}`);

export const getDepartment = (slug: string | number) =>
  api.get<DepartmentDetail>(`/departments/${slug}`);

export interface GalleryItem {
  id: number;
  title: string;
  image: string;
}

export const getGallery = () =>
  api.get<GalleryItem[]>('/gallery');

export default api;



