# 🏢 The Business Hub (TBH) - Website

A modern, responsive website for The Business Hub - a premier business community and workspace solution in Maadi, Egypt.

## 🌐 Live Demo

**Production Site:** [tbh-local-test-a67dc.web.app](https://tbh-local-test-a67dc.web.app)  
**Alternative URL:** [tbh-local-test-a67dc.firebaseapp.com](https://tbh-local-test-a67dc.firebaseapp.com)

## 🚀 Features

- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Dynamic Header Carousel** - Showcases different aspects of TBH with smooth transitions
- **Interactive Components** - Modern UI with smooth animations and transitions
- **Contact Forms** - Easy communication with the TBH team
- **App Integration** - Direct links to iOS and Android apps
- **Social Media Integration** - Connect with TBH on Facebook and Instagram
- **Local Image Assets** - Fast loading with optimized local images

## 🛠️ Tech Stack

- **Frontend Framework:** React.js
- **Styling:** CSS3 with custom animations
- **Deployment:** Firebase Hosting
- **Build Tool:** Create React App
- **Image Format:** WebP for optimal performance

## 🔒 Security Status

### ✅ **Security Measures Implemented**
- **reCAPTCHA Integration** - All contact forms protected against bots
- **Input Validation** - Client-side validation for all form inputs
- **HTTPS Only** - All external links use secure connections
- **Local Assets** - All images served locally (no external dependencies)
- **Content Security** - No use of dangerous DOM manipulation methods
- **Dependency Updates** - Regular security updates applied

### ⚠️ **Current Vulnerabilities (Development Only)**
- **9 vulnerabilities remaining** (3 moderate, 6 high) - All in development dependencies
- **No production vulnerabilities** - These only affect development environment
- **Vulnerabilities are in:** `react-scripts` development dependencies (webpack-dev-server, svgo, etc.)

### 🔧 **Security Recommendations**
1. **Regular Updates** - Run `npm audit` and `npm audit fix` regularly
2. **Production Build** - Use `npm run build` for production (vulnerabilities don't affect production)
3. **HTTPS Enforcement** - Already implemented via Firebase Hosting
4. **Input Sanitization** - All user inputs are properly validated

### 📊 **Vulnerability Summary**
- **Fixed:** 27 vulnerabilities (including 1 critical)
- **Remaining:** 9 development-only vulnerabilities
- **Risk Level:** Low (development environment only)

## 📱 Key Sections

### Header Section
- Dynamic carousel showcasing TBH's value propositions
- Responsive design for mobile and desktop
- Interactive navigation dots and arrows

### Solutions Section
- Office spaces and meeting rooms
- Professional business environment
- Flexible workspace solutions

### Facilities Section
- Free WiFi
- Security services
- LED lighting
- Cafeteria
- Printing services
- Whiteboard facilities

### Digitalized Section
- Mobile app integration
- Smart booking system
- Door access control
- Invoicing system
- Attendance tracking

### Companies Section
- Showcase of partner companies
- Interactive carousel of business partners
- Professional networking opportunities

### Contact Section
- Contact form
- Location information
- Social media links

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tbh-new-website-52742
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Available Scripts

### `npm start`
Runs the app in development mode with hot reloading.

### `npm run build`
Creates an optimized production build in the `build` folder.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run eject`
**⚠️ Warning: This is a one-way operation!**
Ejects from Create React App to get full control over configuration.

### `npm audit`
Checks for security vulnerabilities in dependencies.

### `npm audit fix`
Automatically fixes security vulnerabilities where possible.

## 🏗️ Project Structure

```
src/
├── components/
│   ├── comingSoon/          # Coming soon page components
│   ├── companies/           # Companies showcase
│   ├── contactUs/           # Contact form and information
│   ├── customCarousel/      # Reusable carousel component
│   ├── digitalizedSection/  # Digital features showcase
│   ├── facilities/          # Facilities and amenities
│   ├── footer/              # Footer component
│   ├── getOurApp/           # App download section
│   ├── headers/             # Header components
│   ├── navbar/              # Navigation bar
│   └── solutionsSection/    # Solutions showcase
├── imgs/                    # All image assets (local)
└── App.js                   # Main application component
```

## 🎨 Design Features

- **Modern UI/UX** - Clean, professional design
- **Smooth Animations** - CSS transitions and keyframes
- **Responsive Layout** - Mobile-first approach
- **Optimized Images** - WebP format for faster loading
- **Interactive Elements** - Hover effects and transitions

## 📱 Mobile App Integration

The website integrates seamlessly with TBH's mobile applications:

- **iOS App:** [App Store](https://apps.apple.com/eg/app/the-business-hub/id6453887394)
- **Android App:** [Google Play Store](https://play.google.com/store/apps/details?id=space.thebusinesshub.android)

## 🌍 Deployment

This project is deployed on **Firebase Hosting** with the following URLs:
- Primary: `https://tbh-local-test-a67dc.web.app`
- Alternative: `https://tbh-local-test-a67dc.firebaseapp.com`

### Deployment Process
1. Build the project: `npm run build`
2. Deploy to Firebase: `firebase deploy`

## 📞 Contact Information

- **Website:** [tbh-local-test-a67dc.web.app](https://tbh-local-test-a67dc.web.app)
- **Facebook:** [The Business Hub](https://www.facebook.com/thebusinesshub.space)
- **Instagram:** [@thebusinesshub.space](https://instagram.com/thebusinesshub.space)
- **Location:** [Google Maps](https://maps.app.goo.gl/SZcBqrXwYaXtdBku7)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is proprietary software for The Business Hub. All rights reserved.

## 🙏 Acknowledgments

- React.js community
- Firebase for hosting
- All TBH team members and contributors

---

**Built with ❤️ for The Business Hub Community**
