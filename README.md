# VyomGarud - Landing Page

A modern, responsive landing page for VyomGarud - a UAV/drone systems company with a military-grade, professional identity.

## 🚀 Features

- **Modern Design**: Dark, futuristic aesthetic with military-grade styling
- **Fully Responsive**: Optimized for all device sizes
- **Smooth Animations**: Powered by Framer Motion for engaging user experience
- **Performance Optimized**: Built with Next.js 14 and React 18

## 📸 Screenshots

### Desktop View (1920x1080)
![Desktop Full Page](screenshots/desktop-full.png)

### Tablet View (768x1024)
![Tablet Full Page](screenshots/tablet-full.png)

### Mobile View (375x667)
![Mobile Full Page](screenshots/mobile-full.png)

### Hero Section
![Hero Section](screenshots/hero-section.png)

## 🎨 Design System

### Colors
- **Charcoal**: `#1a1a1a` - Primary background
- **Orange**: `#ff7b00` - Accent color for CTAs and highlights
- **White**: Primary text color
- **Gray variants**: Used for secondary text and borders

### Typography
- **Primary Font**: Poppins (with fallbacks to Inter and Montserrat)
- **Weights**: 300, 400, 500, 600, 700

### Sections
1. **Hero**: Company name, tagline, CTAs, and visual elements
2. **About**: Mission statement and company overview
3. **Capabilities**: 4 product/service cards with icons
4. **Highlights**: 3 key feature bullets
5. **Contact/Footer**: Contact form and information

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd VyomGarud
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build

To create a production build:

```bash
npm run build
npm start
```

## 📁 Project Structure

```
VyomGarud/
├── app/
│   ├── layout.tsx      # Root layout with font configuration
│   ├── page.tsx        # Main page component
│   └── globals.css     # Global styles and Tailwind imports
├── components/
│   ├── Hero.tsx        # Hero section component
│   ├── About.tsx       # About section component
│   ├── Capabilities.tsx # Capabilities/Products section
│   ├── Highlights.tsx  # Highlights section
│   └── Contact.tsx     # Contact form and footer
├── public/             # Static assets
└── package.json        # Dependencies and scripts
```

## 🎯 Design Notes

### Inspiration
The design draws inspiration from modern military and defense technology companies, emphasizing:
- **Reliability**: Clean, confident design language
- **Precision**: Sharp edges and structured layouts
- **Advanced Technology**: Futuristic elements and smooth animations

### Animation Strategy
- Subtle entrance animations using Framer Motion
- Hover effects on interactive elements
- Scroll-triggered animations for sections
- Smooth transitions throughout

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 📝 Notes

- All components are client-side rendered for animations
- Form submission is currently handled client-side (can be extended with API routes)
- Icons are from Lucide React library
- Color scheme follows the specified charcoal, white, and orange palette

## 👤 Author

**Tushar Shukla**

## 📄 License

This project is created as part of the VyomGarud Web Developer Assessment.

