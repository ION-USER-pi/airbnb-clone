# 🏠 Airbnb Clone - Full Stack Booking Platform

![Airbnb Clone](/airbnb-clone.png)

A production-ready Airbnb clone with property listings, reservations, and advanced search functionality. Built with Next.js 15, React 19, Tailwind CSS, Prisma, MongoDB, and NextAuth for authentication with Google and GitHub OAuth support.

**Credit:** This project is based on the tutorial by [Antonio Erdeljac (Code With Antonio)](https://github.com/antonioerdeljac)

## ✨ Features

### 🔐 **Authentication**
- 📧 **Email/Password** - Traditional credential-based authentication
- 🐙 **GitHub OAuth** - Sign in with GitHub account
- 🔵 **Google OAuth** - Sign in with Google account
- 🔒 **Secure Sessions** - JWT-based session management with NextAuth
- 🔑 **Prisma Adapter** - Seamless database integration for auth

### 🏡 **Property Listings**
- ➕ **Multi-Step Creation** - Intuitive 6-step listing creation wizard
- 🏷️ **Category Selection** - Choose from 15 unique property categories
- 🗺️ **Location Picker** - Interactive map with country autocomplete
- 🛏️ **Amenities Counter** - Guests, rooms, and bathrooms configuration
- 🖼️ **Image Upload** - Cloudinary CDN integration for property photos
- 💰 **Pricing Setup** - Set nightly rates for your property

### 🏷️ **Property Categories**
- 🏖️ **Beach** - Properties close to the beach
- 🌬️ **Windmills** - Properties with windmills
- 🏛️ **Modern** - Modern architecture properties
- 🌄 **Countryside** - Rural countryside properties
- 🏊 **Pools** - Properties with swimming pools
- 🏝️ **Islands** - Island properties
- 🎣 **Lake** - Lakeside properties
- ⛷️ **Skiing** - Ski-in/ski-out properties
- 🏰 **Castles** - Historic castle properties
- 🏕️ **Camping** - Camping and glamping spots
- ❄️ **Arctic** - Arctic adventure properties
- 🦇 **Cave** - Unique cave dwellings
- 🏜️ **Desert** - Desert oasis properties
- 🏚️ **Barns** - Converted barn properties
- 💎 **Lux** - Luxury premium properties

### 📅 **Reservations System**
- 📆 **Date Range Picker** - Interactive calendar for booking dates
- 💰 **Price Calculation** - Automatic total price based on selected dates
- 🚫 **Date Blocking** - Prevents double bookings with reserved date validation
- 📋 **Booking Management** - Create and cancel reservations

### 🔍 **Search & Filters**
- 📍 **Location Filter** - Search by country/region with map preview
- 📅 **Date Filter** - Filter by check-in and check-out dates
- 👥 **Guest Filter** - Filter by number of guests
- 🛏️ **Room Filter** - Filter by number of rooms
- 🚿 **Bathroom Filter** - Filter by number of bathrooms
- 🏷️ **Category Filter** - Browse by property category

### 👤 **User Dashboard**
- ❤️ **Favorites** - Save and manage favorite listings
- 🧳 **My Trips** - View all your upcoming and past reservations
- 🏠 **My Properties** - Manage your listed properties
- 📥 **Guest Reservations** - View reservations made on your properties

### 🚀 **Core Platform Features**
- 📱 **Responsive Design** - Mobile-first approach with Tailwind CSS
- ⏳ **Loading States** - Smooth loading indicators and skeletons
- ❌ **Error Handling** - User-friendly error pages
- 🍞 **Toast Notifications** - Real-time feedback with react-hot-toast
- 🗺️ **Interactive Maps** - Leaflet-powered location display
- 🌍 **Country Data** - World countries with flags and coordinates

## 🛠️ Tech Stack

### **Frontend**
- [Next.js 15](https://nextjs.org/) - React framework with App Router & Turbopack
- [React 19](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS 4](https://tailwindcss.com/) - Utility-first styling
- [React Hook Form](https://react-hook-form.com/) - Form handling
- [Zustand](https://zustand-demo.pmnd.rs/) - Lightweight state management
- [React Icons](https://react-icons.github.io/react-icons/) - Icon library
- [React Spinners](https://www.davidhu.io/react-spinners/) - Loading indicators

### **Backend & Database**
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction) - Serverless API endpoints
- [Prisma](https://www.prisma.io/) - TypeScript ORM
- [MongoDB](https://www.mongodb.com/) - NoSQL database
- [NextAuth.js](https://next-auth.js.org/) - Authentication for Next.js
- [bcrypt](https://www.npmjs.com/package/bcrypt) - Password hashing

### **Maps & Location**
- [Leaflet](https://leafletjs.com/) - Interactive maps
- [React Leaflet](https://react-leaflet.js.org/) - React components for Leaflet
- [World Countries](https://www.npmjs.com/package/world-countries) - Country data
- [Country Flag Icons](https://www.npmjs.com/package/country-flag-icons) - Flag icons
- [React Select](https://react-select.com/) - Country autocomplete dropdown

### **Media & Utilities**
- [Cloudinary](https://cloudinary.com/) - Image upload and CDN
- [next-cloudinary](https://next.cloudinary.dev/) - Cloudinary integration for Next.js
- [Axios](https://axios-http.com/) - HTTP client
- [date-fns](https://date-fns.org/) - Date utility library
- [react-date-range](https://www.npmjs.com/package/react-date-range) - Date range picker
- [query-string](https://www.npmjs.com/package/query-string) - URL query string parsing
- [react-hot-toast](https://react-hot-toast.com/) - Toast notifications

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js (v18 or higher)
- npm, yarn, pnpm, or bun
- Git
- Accounts for:
  - [MongoDB Atlas](https://www.mongodb.com/atlas) (Database)
  - [Cloudinary](https://cloudinary.com/) (Image uploads)
  - [GitHub Developer](https://github.com/settings/developers) (OAuth - optional)
  - [Google Cloud Console](https://console.cloud.google.com/) (OAuth - optional)

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/git-adventures/airbnb-clone.git
cd airbnb-clone
```

### 2. Install dependencies
```bash
npm install
# or
bun install
```

### 3. Setup Environment Variables

Create a `.env` file in the root directory:

```env
# MongoDB Database
DATABASE_URL=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>

# NextAuth Configuration
NEXTAUTH_SECRET=your_nextauth_secret_generate_with_openssl
NEXTAUTH_URL=http://localhost:3000

# GitHub OAuth (optional)
GITHUB_ID=your_github_oauth_client_id
GITHUB_SECRET=your_github_oauth_client_secret

# Google OAuth (optional)
GOOGLE_CLIENT_ID=your_google_oauth_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret

# Cloudinary (for image uploads)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
```

### 4. Setup Prisma Database

```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# (Optional) Open Prisma Studio to manage database
npx prisma studio
```

### 5. Start the development server

```bash
npm run dev
# or
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## 🔧 Troubleshooting

### Database Issues
- Ensure `DATABASE_URL` is correct and includes the database name
- Run `npx prisma db push` to sync schema
- Check MongoDB Atlas dashboard for connection status
- Whitelist your IP address in MongoDB Atlas Network Access

### Authentication Issues
- Verify OAuth credentials are correct
- Check callback URLs match your `NEXTAUTH_URL`
- Ensure `NEXTAUTH_SECRET` is set (generate with `openssl rand -base64 32`)
- For Google OAuth, configure authorized redirect URIs

### Image Upload Issues
- Verify `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` is set correctly
- Configure upload presets in Cloudinary dashboard
- Check browser console for CORS errors

### Map Not Loading
- Leaflet requires client-side rendering (already handled with dynamic imports)
- Check if location data is being passed correctly

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Documentation](https://next-auth.js.org/getting-started/introduction)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [MongoDB Atlas Documentation](https://www.mongodb.com/docs/atlas/)
- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [Leaflet Documentation](https://leafletjs.com/reference.html)

## 🙏 Acknowledgments

- [YouTube Tutorial](https://youtu.be/c_-b_isI4vg) - Full 8+ hour build tutorial
- [Code With Antonio](https://github.com/antonioerdeljac) - Course creator
- [Vercel](https://vercel.com/) - Deployment platform

---

⭐ If you found this project helpful, please give it a star!

📚 Resources:
- Try [MongoDB Atlas](https://www.mongodb.com/atlas) - Cloud database
- Try [Cloudinary](https://cloudinary.com/) - Media management
- Try [NextAuth.js](https://next-auth.js.org/) - Authentication library
- Try [Prisma](https://www.prisma.io/) - Next-generation ORM
- Try [Vercel](https://vercel.com/) - Deployment platform
