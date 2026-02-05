# 🌾 Crop Navi - Smart Agriculture Management System

**Crop Navi** is a comprehensive agricultural management platform built with Next.js, designed to help farmers make data-driven decisions about crop cultivation, disease management, market analysis, and sustainability tracking.

## ✨ Features

### 🌱 Core Agricultural Features
- **Crop Recommendation System** - AI-powered recommendations based on soil conditions, weather, and location
- **Disease Detection** - Identify crop diseases using image analysis and AI
- **Weather Dashboard** - Real-time weather data and forecasts for farming decisions
- **Sustainability Score** - Track and improve your farm's environmental impact

### 📊 Business & Market Tools
- **Market Analysis** - Real-time crop prices and market trends
- **POS System** - Point of sale for agricultural products
- **Inventory Management** - Track seeds, fertilizers, and equipment
- **Sales Tracking** - Monitor your agricultural sales and revenue

### 👥 Community & Learning
- **Community Forum** - Connect with other farmers and agricultural experts
- **Educational Resources** - Learn best practices for sustainable farming
- **Achievements System** - Gamified goals to encourage sustainable practices
- **AI Chatbot** - Get instant answers to farming questions

### 📍 Additional Features
- **Interactive Maps** - Leaflet-based mapping for field management
- **Multilingual Support** - Includes Hindi language support for Indian farmers
- **User Profiles** - Personalized dashboard and preferences
- **Support System** - Technical assistance and help center

## 🚀 Technology Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives
- **Maps**: Leaflet & React Leaflet
- **Charts**: Recharts
- **AI/ML**: Google Generative AI (Gemini)
- **Backend**: Firebase (Authentication, Database)
- **Database**: SQLite for local POS data
- **Forms**: React Hook Form with Zod validation

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js**: Version 18.x or higher (recommended: 20.x)
- **npm**: Version 8.x or higher (comes with Node.js)
- **Git**: For version control (optional)

## 🎯 Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Environment Variables**
   - Copy `.env.example` to `.env.local`
   - Add your Google Generative AI API key (required)
   - Configure Firebase credentials (optional - app works in demo mode)

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - The app should now be running!

## 📖 Detailed Setup Instructions

For comprehensive setup instructions including API key configuration, database setup, and troubleshooting, see **[SETUP.md](SETUP.md)**.

## 📁 Project Structure

```
crop-navi/
├── src/
│   ├── app/                    # Next.js app directory (pages & layouts)
│   │   ├── dashboard/          # Main dashboard
│   │   ├── crop-recommendation/# Crop recommendation feature
│   │   ├── disease-detection/  # Disease detection feature
│   │   ├── market-analysis/    # Market analysis tools
│   │   ├── pos/                # Point of Sale system
│   │   ├── community/          # Community forum
│   │   └── ...                 # Other feature pages
│   ├── components/             # Reusable React components
│   │   ├── ui/                 # UI component library
│   │   ├── layout/             # Layout components
│   │   └── chatbot/            # Chatbot components
│   ├── ai/                     # AI flows and tools
│   ├── data/                   # Mock data and seed files
│   ├── lib/                    # Utility functions
│   └── hooks/                  # Custom React hooks
├── public/                     # Static assets
├── docs/                       # Documentation files
└── *.db                        # SQLite database files

```

## 🔧 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## 🗄️ Database Files

The project includes SQLite databases:
- `crop-navi.db` - Main application data
- `pos.db` - Point of sale system data

These files are included and will work out of the box.

## 🔑 API Keys & Configuration

The app requires:
- ✅ **Google Generative AI API Key** (Required) - For AI-powered features
- ⚠️ **Firebase Configuration** (Optional) - App works in demo mode without Firebase

See [SETUP.md](SETUP.md) for detailed instructions on obtaining and configuring API keys.

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🤝 Support

For issues, questions, or assistance:
1. Check the in-app Support page
2. Review [SETUP.md](SETUP.md) for troubleshooting
3. Contact the project maintainer

## 📄 License

This project is for educational and agricultural development purposes.

---

**Built with ❤️ for farmers and agricultural communities**
