# 🎓 EduPortal - Modern Frontend Architecture

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation bar with auth state
│   ├── Footer.jsx      # Footer with links
│   ├── Card.jsx        # Reusable card component
│   ├── Loader.jsx      # Loading spinner
│   ├── ErrorMessage.jsx # Error display component
│   ├── Button.jsx      # (existing) Reusable button
│   ├── InputField.jsx  # (existing) Form input
│   ├── Alert.jsx       # (existing) Alert messages
│   ├── AuthCard.jsx    # (existing) Auth wrapper
│   ├── StatCard.jsx    # (existing) Dashboard stats
│   └── ProtectedRoute.jsx # (existing) Route guard
│
├── pages/              # Page components
│   ├── Home.jsx        # Landing page
│   ├── About.jsx       # About us page
│   ├── Courses.jsx     # Courses listing (dynamic)
│   ├── Gallery.jsx     # Image gallery (dynamic)
│   ├── Profile.jsx     # User profile (editable)
│   ├── Login.jsx       # (existing) Login page
│   ├── Signup.jsx      # (existing) Signup page
│   ├── VerifyOtp.jsx   # (existing) OTP verification
│   └── Dashboard.jsx   # (existing) User dashboard
│
├── services/           # API services
│   └── api.js          # Axios instance with interceptors
│
├── hooks/              # Custom React hooks
│   └── useFetch.js     # Reusable data fetching hook
│
├── context/            # React Context
│   └── AuthContext.jsx # (existing) Authentication context
│
├── api/                # (existing) API utilities
│   ├── authApi.js      # Auth API calls
│   └── axiosInstance.js # (legacy - replaced by services/api.js)
│
├── App.jsx             # Main app with routing
├── main.jsx            # Entry point
└── index.css           # Tailwind CSS + global styles
```

## 🎨 Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v7
- **HTTP Client**: Axios
- **State Management**: React Context API

## 🚀 Features

### ✅ Implemented

1. **Component-Based Architecture**
   - All UI elements are reusable components
   - Consistent design system with Tailwind

2. **Dynamic Data Fetching**
   - Custom `useFetch` hook for API calls
   - Loading states and error handling
   - Automatic token management

3. **5 Main Pages**
   - **Home**: Hero section + features + CTA
   - **About**: Mission, values, stats
   - **Courses**: Dynamic course listing with filters
   - **Gallery**: Image grid with lightbox
   - **Profile**: Editable user profile with photo upload

4. **Authentication Flow**
   - Login/Signup with OTP verification
   - Protected routes
   - Token-based auth with auto-refresh

5. **Responsive Design**
   - Mobile-first approach
   - Hamburger menu for mobile
   - Adaptive layouts

## 🔌 API Endpoints

### Backend Routes

```javascript
// Public
GET  /api/courses       // Get all courses
GET  /api/gallery       // Get gallery images

// Protected (requires token)
GET  /api/auth/profile  // Get user profile
PUT  /api/auth/profile  // Update user profile
```

## 📝 Usage Examples

### 1. Using the Card Component

```jsx
import Card from '../components/Card';

<Card
  title="Course Title"
  description="Course description"
  image="https://example.com/image.jpg"
  badge="Beginner"
  onClick={() => console.log('Clicked')}
/>
```

### 2. Using the useFetch Hook

```jsx
import { useFetch } from '../hooks/useFetch';

const { data, loading, error } = useFetch('/courses');

if (loading) return <Loader />;
if (error) return <ErrorMessage message={error} />;

return data.map(item => <Card key={item.id} {...item} />);
```

### 3. Making API Calls

```jsx
import API from '../services/api';

// GET request
const response = await API.get('/courses');

// POST request
const response = await API.post('/auth/login', { email, password });

// PUT request with file upload
const formData = new FormData();
formData.append('name', 'John');
formData.append('photo', file);

const response = await API.put('/auth/profile', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
```

## 🎯 Core Principles

1. **No Hardcoding**: All data comes from API
2. **Reusability**: Components are generic and reusable
3. **Error Handling**: Every API call has error handling
4. **Loading States**: Show loaders during data fetch
5. **Responsive**: Works on all screen sizes

## 🔧 Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Environment Variables

Create `.env` file:

```env
VITE_API_URL=http://localhost:5110/api
```

## 📦 Dependencies

```json
{
  "dependencies": {
    "axios": "^1.15.0",
    "react": "^19.2.4",
    "react-dom": "^19.2.4",
    "react-router-dom": "^7.14.1"
  },
  "devDependencies": {
    "tailwindcss": "^3.x",
    "postcss": "^8.x",
    "autoprefixer": "^10.x",
    "vite": "^8.0.4"
  }
}
```

## 🎨 Tailwind Configuration

The project uses Tailwind CSS with custom configuration:

- **Primary Color**: Indigo (600)
- **Secondary Color**: Purple (600)
- **Font**: System fonts (sans-serif)

## 🔐 Authentication Flow

1. User signs up → OTP sent to email
2. User verifies OTP → Token generated
3. Token stored in localStorage
4. Token attached to all API requests
5. On 401 error → Auto redirect to login

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚧 Future Enhancements

- [ ] Add course detail page
- [ ] Implement search functionality
- [ ] Add pagination for courses
- [ ] Implement real image upload (Cloudinary)
- [ ] Add user dashboard with enrolled courses
- [ ] Implement course enrollment system
- [ ] Add payment integration
- [ ] Create admin panel

## 📄 License

MIT License - Feel free to use this project for learning!

---

**Built with ❤️ using React + Tailwind CSS**
