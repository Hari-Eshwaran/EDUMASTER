export type Page = 
  | 'landing' | 'login' | 'signup' 
  | 'student' | 'instructor' | 'admin' 
  | 'courses' | 'video' | 'profile' | 'notifications' | 'settings'
  | 'enrolled-courses' | 'learning-hours' | 'certificates' | 'progress'
  | 'students' | 'course-analytics' | 'revenue' | 'ratings'
  | 'payment' | 'payment-success';

export type UserRole = 'student' | 'instructor' | 'admin' | null;
