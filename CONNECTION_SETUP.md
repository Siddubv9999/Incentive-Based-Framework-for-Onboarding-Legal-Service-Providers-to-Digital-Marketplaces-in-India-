# LegalGate - Frontend & Backend Connection Setup

This document describes the complete setup to connect the LegalGate frontend (React) with the backend (Node.js/Express/MongoDB).

## 🚀 Setup Complete!

The frontend and backend have been successfully connected with the following features:

### ✅ Backend Features Implemented:
- ✅ Express server with CORS enabled
- ✅ MongoDB connection ready
- ✅ User authentication (register/login/logout)
- ✅ JWT-based authentication with HTTP-only cookies
- ✅ Password hashing with bcrypt
- ✅ Basic gig management API structure
- ✅ Error handling middleware
- ✅ Route protection with JWT middleware

### ✅ Frontend Features Implemented:
- ✅ Axios HTTP client configuration
- ✅ Login/Register forms with validation
- ✅ User state management with localStorage
- ✅ Protected routes and authentication flow
- ✅ API integration utilities
- ✅ Updated navbar with user status and logout

## 🔧 Running the Application

### Prerequisites
- Node.js installed
- MongoDB running (locally or cloud)

### Start the Backend
```powershell
cd "c:\Users\User\Downloads\LegalGate-main\LegalGate-main\server"
npm start
```
Server will run on: http://localhost:8080

### Start the Frontend  
```powershell
cd "c:\Users\User\Downloads\LegalGate-main\LegalGate-main\client"
npm run dev
```
Client will run on: http://localhost:5173

## 🔑 Environment Configuration

Update the `.env` file in the server directory:

```env
MONGO=mongodb://localhost:27017/legalgate
JWT_KEY=your_secure_jwt_secret_key_here
```

For production, use MongoDB Atlas URL:
```env
MONGO=mongodb+srv://username:password@cluster.mongodb.net/legalgate
JWT_KEY=your_super_secure_jwt_secret_key_here
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login  
- `POST /api/auth/logout` - User logout

### Gigs (Protected)
- `GET /api/gigs` - Get all gigs
- `GET /api/gigs/single/:id` - Get specific gig
- `POST /api/gigs` - Create gig (sellers only)
- `DELETE /api/gigs/:id` - Delete gig (owner only)

### Other Endpoints (Placeholder)
- `/api/orders` - Order management
- `/api/conversations` - Chat conversations  
- `/api/messages` - Messages
- `/api/reviews` - Gig reviews

## 🛡️ Authentication Flow

1. **Registration**: User registers → Password hashed → User saved to DB
2. **Login**: Credentials verified → JWT token generated → Token sent as HTTP-only cookie
3. **Protected Routes**: JWT token verified on each protected request
4. **Logout**: JWT cookie cleared

## 💾 Database Schema

### User Model
```javascript
{
  username: String (required, unique)
  email: String (required, unique) 
  password: String (required, hashed)
  img: String (optional)
  country: String (required)
  phone: String (optional)
  desc: String (optional)
  isSeller: Boolean (default: false)
}
```

### Gig Model
```javascript
{
  userId: ObjectId (required)
  title: String (required)
  desc: String (required)
  totalStars: Number (default: 0)
  starNumber: Number (default: 0)
  cat: String (required)
  price: Number (required)
  cover: String (required)
  images: [String]
  shortTitle: String (required)
  shortDesc: String (required)
  deliveryTime: Number (required)
  revisionNumber: Number (required)
  features: [String]
  sales: Number (default: 0)
}
```

## 🎯 Next Steps

To complete the full marketplace functionality:

1. **Implement remaining controllers**:
   - Order management
   - Message system
   - Review system
   - Conversation handling

2. **Add file upload**:
   - Cloudinary integration for images
   - Profile picture upload

3. **Enhance frontend**:
   - Gig creation form
   - Order management pages
   - Real-time messaging
   - Payment integration (Stripe)

4. **Add search & filters**:
   - Advanced gig filtering
   - Category-based browsing
   - Price range filters

## 🔐 Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT tokens in HTTP-only cookies
- ✅ CORS configuration
- ✅ Input validation
- ✅ Error handling middleware

## 🧪 Testing the Connection

1. Visit http://localhost:5173
2. Register a new user
3. Login with credentials  
4. Check user state persists
5. Try logout functionality

## 📱 Frontend Components Updated

- `Login.jsx` - Complete login form with API integration
- `Register.jsx` - Complete registration form with seller toggle
- `Navbar.jsx` - User authentication state and logout
- `Gigs.jsx` - API integration for gig fetching
- `utils/api.js` - Centralized API calls

## 🎉 Success Indicators

- ✅ Both servers running without errors
- ✅ MongoDB connection established  
- ✅ User registration/login working
- ✅ JWT authentication flow active
- ✅ Frontend-backend communication established
- ✅ CORS properly configured

The LegalGate application is now ready for user registration, authentication, and basic marketplace functionality!
