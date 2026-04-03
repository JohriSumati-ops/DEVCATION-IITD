# The Citadel - College Roadmap Application

A comprehensive web application for college preparation, entrance exams, and scholarship management.

## 📁 Folder Structure

```
citadel/
├── index.html                 # Main HTML file
├── css/
│   ├── styles.css            # Global styles, typography, variables
│   ├── components.css        # UI components (navbar, cards, modals, etc.)
│   └── responsive.css        # Media queries for mobile/tablet/desktop
├── js/
│   ├── theme.js              # Theme toggle (dark/light mode)
│   ├── calendar.js           # Calendar functionality
│   ├── exams.js              # Exam data and filtering
│   ├── scholarships.js       # Scholarship data and filtering
│   ├── notifications.js      # Notification system
│   ├── auth.js               # Authentication and login modal
│   └── main.js               # Main app controller
└── README.md                 # This file
```

## 📊 File Descriptions

### HTML Structure (`index.html`)
- Clean semantic HTML markup
- Links to all CSS and JavaScript files
- Organized sections for each feature:
  - Navigation bar
  - Hero section
  - Roadmap timeline
  - Exams section
  - Scholarships section
  - Calendar section
  - Login modal
  - Footer
- Notification center container

### CSS Files

#### `css/styles.css` (Global Styles)
- CSS custom properties (variables) for theming
- Dark and light theme definitions
- Typography settings (fonts, sizes, weights)
- Global element styling
- Button styles
- Form elements
- Utility classes

**Key Features:**
- Theme variables for easy customization
- Vintage and soft color palettes
- Consistent typography hierarchy
- Responsive form inputs
- Utility classes for margins and padding

#### `css/components.css` (Component Styles)
- Navbar/Navigation styling
- Hero section layout
- Timeline component
- Card components (exams, scholarships)
- Calendar styling
- Modal/Dialog styling
- Footer
- Search and filter controls
- Grid layouts
- Notification system

**Key Features:**
- Styled navigation with hover effects
- Hero section with gradient text
- Interactive cards with animations
- Calendar grid layout
- Beautiful modal with animations
- Notification positioning and styling

#### `css/responsive.css` (Media Queries)
- Mobile-first responsive design
- Breakpoints:
  - Tablet: 768px - 1024px
  - Mobile: 480px - 768px
  - Small mobile: < 480px
- Landscape mode adjustments
- Print styles
- Reduced motion preferences
- High DPI screen support

**Key Features:**
- Flexible typography at different screen sizes
- Optimized navigation for mobile
- Single-column layouts on small screens
- Touch-friendly button sizes
- Proper font sizing for readability

### JavaScript Files

#### `js/theme.js` (Theme Management)
**Functions:**
- `initTheme()` - Initialize theme on page load
- `toggleTheme()` - Switch between dark/light mode
- `applyTheme(theme)` - Apply theme to document
- `updateThemeToggleButton(theme)` - Update button icon
- `detectSystemTheme()` - Detect system preference

**Features:**
- localStorage persistence
- System preference detection
- Automatic button icon updates
- Event listeners for system theme changes

#### `js/calendar.js` (Calendar System)
**Functions:**
- `renderCalendar()` - Generate calendar for current month
- `previousMonth()` - Navigate to previous month
- `nextMonth()` - Navigate to next month
- `getDaysInMonth(date)` - Get days in month
- `getFirstDayOfMonth(date)` - Get first day
- `formatMonthYear(date)` - Format month/year display
- `highlightExamDeadlines(dateStr)` - Highlight exams on date
- `getUpcomingExams()` - Get exams in next 7 days
- `getExamsInMonth(month, year)` - Get exams in specific month

**Features:**
- Interactive month navigation
- Today highlighting
- Exam deadline indicators
- Click handlers for date selection

#### `js/exams.js` (Exam Management)
**Data:**
- Array of 38+ entrance exams with:
  - Name
  - Type (national, university, state)
  - Deadline
  - Official website

**Functions:**
- `renderExams(examsToShow)` - Display exam cards
- `filterExams()` - Filter by search and type
- `sortExamsByDeadline()` - Sort by nearest deadline
- `getExamsByType(type)` - Filter by exam type
- `getPastExams()` - Get past deadlines
- `getUpcomingExams(daysAhead)` - Get upcoming exams
- `formatDate(dateStr)` - Format date display

**Features:**
- Real-time search filtering
- Type-based filtering
- Deadline sorting
- Direct links to official websites
- Responsive card grid

#### `js/scholarships.js` (Scholarship Management)
**Data:**
- Array of 11 scholarships with:
  - Name
  - Amount (annual)
  - State/availability
  - Application website

**Functions:**
- `renderScholarships(scholarshipsToShow)` - Display cards
- `filterScholarships()` - Filter by search and state
- `sortScholarshipsByAmount()` - Sort by highest amount
- `getScholarshipsByState(state)` - Filter by state
- `getScholarshipsByAmountRange(min, max)` - Range filter
- `getTopScholarships(count)` - Get top scholarships
- `getScholarshipsByPurpose(purpose)` - Filter by purpose
- `getScholarshipStats()` - Get statistics

**Features:**
- State-based filtering
- Amount range filtering
- Search functionality
- Statistics generation
- Application links

#### `js/notifications.js` (Notification System)
**Functions:**
- `showNotification(title, message, type, duration)` - Show notification
- `showSuccess(title, message)` - Success notification
- `showWarning(title, message)` - Warning notification
- `showError(title, message)` - Error notification
- `showExamNotification(examName, deadline)` - Exam alert
- `showScholarshipNotification(name, amount)` - Scholarship alert
- `scheduleReminders()` - Show multiple reminders
- `showDailyTip()` - Random daily tip
- `notifyUpcomingExams(daysAhead)` - Upcoming exams alert
- `clearAllNotifications()` - Clear all notifications

**Features:**
- Multiple notification types
- Auto-dismiss with duration
- Icon mapping
- Fade-out animation
- Toast-style positioning
- HTML escaping for security

#### `js/auth.js` (Authentication)
**Functions:**
- `openLoginModal()` - Open login dialog
- `closeLoginModal()` - Close login dialog
- `handleLogin(event)` - Process login form
- `loginUser(email, password)` - Authenticate user
- `logoutUser()` - Log out user
- `updateNavbarForLoggedInUser(email)` - Update UI for logged-in
- `updateNavbarForLoggedOutUser()` - Reset UI for logged-out
- `checkExistingLogin()` - Check for stored session
- `isValidEmail(email)` - Validate email format
- `getCurrentUser()` - Get current user data
- `isUserLoggedIn()` - Check login status

**Features:**
- Modal-based login interface
- Email validation
- localStorage session storage
- Navbar updates on login/logout
- Escape key to close modal
- Form validation feedback
- Simulated authentication

#### `js/main.js` (Main Controller)
**Functions:**
- `initializeApp()` - Initialize all components
- `initNavigation()` - Setup navbar functionality
- `setupScrollListeners()` - Animate on scroll
- `setupSmoothScrolling()` - Smooth anchor links
- `getAppStats()` - Get application statistics
- `logAppStats()` - Log stats to console
- `globalSearch(query)` - Search exams & scholarships
- `exportData(type)` - Export data as JSON
- `printPage()` - Print page content
- `sharePage(platform)` - Social sharing
- `setupKeyboardShortcuts()` - Keyboard shortcuts
- `getPerformanceMetrics()` - Get page load metrics

**Features:**
- Centralized initialization
- Intersection Observer for scroll animations
- Global search functionality
- Data export to JSON
- Social sharing
- Performance monitoring
- Error handling
- Online/offline detection
- Keyboard shortcuts

## 🎨 Theme System

### CSS Variables
The application uses CSS custom properties for easy theming:

```css
/* Colors */
--bg          /* Primary background */
--surface     /* Card/container background */
--text        /* Primary text color */
--text-2      /* Secondary text */
--text-3      /* Tertiary text */

/* Accent Colors */
--amber       /* Primary accent */
--copper      /* Secondary accent */
--gold        /* Tertiary accent */

/* Typography */
--ff-head     /* Heading font */
--ff-body     /* Body font */
--ff-mono     /* Monospace font */
```

### Theme Modes
- **Dark Mode** (Default): Vintage palette with muted colors
- **Light Mode**: Soft palette with warm, coral tones

## 📱 Responsive Breakpoints

- **Desktop**: 1025px and above
- **Tablet**: 768px - 1024px
- **Mobile**: 480px - 768px
- **Small Mobile**: < 480px

## 🚀 Getting Started

### Installation
1. Extract files to a directory
2. Open `index.html` in a modern web browser
3. No build process or dependencies required

### Development
- CSS files are organized by purpose (global, components, responsive)
- JavaScript files are modular and can be customized
- All data is hardcoded (can be replaced with API calls)
- localStorage is used for persistence

### Customization

#### Change Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
    --amber: #87a7b3;     /* Change primary color */
    --copper: #cae4db;    /* Change secondary color */
}
```

#### Add More Exams/Scholarships
Edit data arrays in respective JavaScript files:
```javascript
const allExams = [
    { name: 'New Exam', type: 'national', deadline: '2025-05-15', website: '...' },
    // Add more...
];
```

#### Modify Fonts
Update font imports in `index.html` and CSS variables in `css/styles.css`

## 🎯 Features

### Core Features
- ✅ Entrance exam database (38+ exams)
- ✅ Scholarship directory (11 scholarships)
- ✅ Interactive calendar with deadline tracking
- ✅ Real-time search and filtering
- ✅ User authentication (login/logout)
- ✅ Notification system

### User Experience
- ✅ Dark/Light theme toggle
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth scrolling animations
- ✅ Toast notifications
- ✅ Form validation
- ✅ Keyboard shortcuts

### Technical Features
- ✅ No external dependencies
- ✅ localStorage persistence
- ✅ Performance optimized
- ✅ Accessibility support
- ✅ Cross-browser compatible
- ✅ SEO friendly

## 📊 Data Structure

### Exam Object
```javascript
{
    name: 'JEE Main',
    type: 'national',           // 'national', 'university', 'state'
    deadline: '2025-01-15',     // YYYY-MM-DD format
    website: 'https://...'      // Official website URL
}
```

### Scholarship Object
```javascript
{
    name: 'National Scholarship',
    amount: '₹12,000/year',     // Annual amount
    state: 'all',               // 'all' or specific state
    website: 'https://...'      // Application website
}
```

## 🔧 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Notes

### Security
- HTML escaping implemented for user inputs
- No sensitive data stored locally
- All external links open in new tabs with security attributes

### Performance
- Optimized CSS with minimal specificity
- Efficient JavaScript with event delegation
- No render-blocking resources
- Smooth 60fps animations

### Accessibility
- Semantic HTML structure
- Proper heading hierarchy
- Color contrast compliance
- Keyboard navigation support
- Focus indicators on interactive elements

## 🔄 Future Enhancements

- Backend API integration
- User accounts and data persistence
- Email notifications for deadlines
- Mobile app version
- AI-powered exam recommendations
- Video tutorials and study resources
- Community forum
- Real-time updates

## 📄 License

This project is provided as-is for educational purposes.

## 👨‍💻 Support

For issues, questions, or suggestions, please refer to the inline code comments in each file.

---

**Version:** 1.0.0  
**Last Updated:** 2025  
**Created with:** HTML5, CSS3, Vanilla JavaScript
