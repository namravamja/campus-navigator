// Configuration file for Campus Navigator
// Update these values for different environments

const CONFIG = {
    // Application
    APP_NAME: 'Silver Oak University - Smart Navigator',
    APP_VERSION: '1.0.0',
    
    // Environment (development, staging, production)
    ENVIRONMENT: 'development',
    
    // API Configuration
    API: {
        // Base URL for API calls (set based on environment)
        BASE_URL: process.env.NODE_ENV === 'production' 
            ? 'https://api.silveroak.edu'
            : 'http://localhost:3000/api',
        
        // API Endpoints (add as you build backend)
        ENDPOINTS: {
            // Authentication
            LOGIN: '/auth/login',
            LOGOUT: '/auth/logout',
            REGISTER: '/auth/register',
            
            // Student
            STUDENT_PROFILE: '/student/profile',
            STUDENT_ATTENDANCE: '/student/attendance',
            STUDENT_GRADES: '/student/grades',
            
            // Academic
            DEPARTMENTS: '/academic/departments',
            COURSES: '/academic/courses',
            TIMETABLE: '/academic/timetable',
            
            // Campus
            BUILDINGS: '/campus/buildings',
            FACILITIES: '/campus/facilities',
            PARKING: '/campus/parking',
            
            // Events
            EVENTS: '/events',
            ANNOUNCEMENTS: '/announcements'
        },
        
        // Timeout in milliseconds
        TIMEOUT: 30000,
        
        // Retry configuration
        RETRY: {
            MAX_ATTEMPTS: 3,
            DELAY: 1000
        }
    },
    
    // Authentication
    AUTH: {
        // Student portal password (development only)
        // NEVER store real credentials here
        DEV_PASSWORD: 'sou@26',
        
        // Token storage key
        TOKEN_KEY: 'auth_token',
        
        // Session timeout in minutes
        SESSION_TIMEOUT: 30
    },
    
    // UI Configuration
    UI: {
        // Animations
        ANIMATIONS: {
            ENABLED: true,
            DURATION: 400  // milliseconds
        },
        
        // Colors (matches CSS variables)
        COLORS: {
            PRIMARY: '#003399',
            SECONDARY: '#e8f0fe',
            SUCCESS: '#28a745',
            ERROR: '#dc3545',
            WARNING: '#ffc107',
            INFO: '#17a2b8'
        },
        
        // Pagination
        ITEMS_PER_PAGE: 10,
        
        // Sidebar
        SIDEBAR_WIDTH: '320px'
    },
    
    // Data Configuration
    DATA: {
        // Parking
        PARKING: {
            // Initial values for demo
            BIKES_INITIAL: 45,
            CARS_INITIAL: 12,
            
            // Maximum slots
            MAX_BIKES: 150,
            MAX_CARS: 50,
            
            // Update interval in milliseconds
            AUTO_REFRESH_INTERVAL: 60000  // 1 minute
        },
        
        // Attendance
        ATTENDANCE: {
            // Threshold percentage for warning
            WARNING_THRESHOLD: 75,
            
            // Status codes
            STATUS: {
                PRESENT: 'P',
                ABSENT: 'A',
                HOLIDAY: 'H'
            }
        }
    },
    
    // Logging
    LOGGING: {
        // Enable console logging
        ENABLED: true,
        
        // Log levels: error, warn, info, debug
        LEVEL: 'info',
        
        // Enable Firebase Analytics (future)
        ANALYTICS_ENABLED: false
    },
    
    // Feature Flags (for gradual rollout)
    FEATURES: {
        STUDENT_PORTAL: true,
        PARKING_STATUS: true,
        DEPARTMENT_TIMETABLE: true,
        EVENT_CALENDAR: false,      // Coming soon
        ONLINE_ASSIGNMENT: false,   // Coming soon
        PAYMENT_PORTAL: false       // Coming soon
    },
    
    // Validation Rules
    VALIDATION: {
        // Password requirements
        PASSWORD: {
            MIN_LENGTH: 6,
            REQUIRE_UPPERCASE: false,
            REQUIRE_NUMBERS: false,
            REQUIRE_SPECIAL: false
        },
        
        // Email validation
        EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        
        // Phone validation (India)
        PHONE_REGEX: /^\+?91?[6-9]\d{9}$/
    },
    
    // Social Media & Contact
    CONTACT: {
        EMAIL: 'info@silveroak.edu',
        PHONE: '+91-XXXX-XXXXXX',
        WEBSITE: 'https://www.silveroak.edu'
    },
    
    // External Services
    THIRD_PARTY: {
        // Font Awesome CDN
        FONT_AWESOME_CDN: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css',
        
        // Google Analytics (future)
        GOOGLE_ANALYTICS_ID: '',
        
        // Firebase Config (future)
        FIREBASE: {
            API_KEY: '',
            AUTH_DOMAIN: '',
            PROJECT_ID: ''
        }
    },
    
    // Development Tools
    DEVTOOLS: {
        // Enable debug mode (shows extra console logs)
        DEBUG: true,
        
        // Mock API responses (for testing without backend)
        USE_MOCK_DATA: false,
        
        // Performance monitoring
        MONITOR_PERFORMANCE: true
    }
};

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
