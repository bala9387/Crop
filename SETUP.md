# 🛠️ Crop Navi - Detailed Setup Guide

This guide will walk you through setting up Crop Navi on your local machine.

## 📋 System Requirements

### Required Software
- **Node.js**: Version 18.x or higher (20.x recommended)
  - Download from: https://nodejs.org/
  - Verify installation: `node --version`
- **npm**: Version 8.x or higher (included with Node.js)
  - Verify installation: `npm --version`

### Recommended
- **Code Editor**: VS Code, WebStorm, or any modern code editor
- **Browser**: Chrome, Firefox, Safari, or Edge (latest version)
- **RAM**: 4GB minimum, 8GB recommended
- **Disk Space**: ~500MB for project and dependencies

## 🚀 Step-by-Step Installation

### Step 1: Extract Project Files

1. Copy the entire `Crop Navi` folder from the pendrive to your computer
2. Choose a location like:
   - Windows: `C:\Users\YourName\Documents\Projects\Crop Navi`
   - Mac/Linux: `~/Projects/Crop Navi`

### Step 2: Open Terminal/Command Prompt

- **Windows**: Right-click in the project folder → "Open in Terminal" or use Command Prompt
- **Mac**: Right-click in the project folder → "New Terminal at Folder"
- **Linux**: Right-click → "Open Terminal Here"

Navigate to the project directory:
```bash
cd "path/to/Crop Navi"
```

### Step 3: Install Dependencies

Run the following command to install all required packages:

```bash
npm install
```

This will:
- Download and install all dependencies from `package.json`
- Take 2-5 minutes depending on your internet speed
- Create a `node_modules` folder (~200-300MB)

**Note**: If you see warnings (in yellow), that's usually okay. Errors (in red) need attention.

### Step 4: Configure Environment Variables

1. **Check for .env.local file**
   - If it exists, check if it has valid values
   - If it doesn't exist, create it from the example below

2. **Create .env.local file** (if needed)
   - In the project root folder, create a file named `.env.local`
   - Copy the contents from `.env.example` (provided in the project)
   - Or use the template below:

```env
# Google Generative AI API Key (REQUIRED)
GOOGLE_GENAI_API_KEY=your_api_key_here

# Firebase Configuration (OPTIONAL - App works in demo mode without these)
NEXT_PUBLIC_FIREBASE_API_KEY=demo-key-placeholder
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=demo.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=demo-project
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=demo.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=000000000000
NEXT_PUBLIC_FIREBASE_APP_ID=1:000000000000:web:demo
```

### Step 5: Get Google Generative AI API Key

The app requires a Google Generative AI (Gemini) API key for AI-powered features.

#### Option A: Use Existing Key (if provided)
If the person sharing this project provided an API key:
- Replace `your_api_key_here` in `.env.local` with the provided key

#### Option B: Get Your Own API Key (recommended for long-term use)

1. **Visit Google AI Studio**
   - Go to: https://aistudio.google.com/app/apikey

2. **Sign in with Google Account**
   - Use your personal Google account

3. **Create API Key**
   - Click "Create API Key"
   - Choose "Create API key in new project" (or select existing project)
   - Copy the generated API key

4. **Add to .env.local**
   - Paste your API key in `.env.local`:
   ```env
   GOOGLE_GENAI_API_KEY=AIzaSy...your_actual_key_here
   ```

5. **Keep it Secure**
   - Never share your API key publicly
   - Don't commit it to Git repositories
   - The `.gitignore` file already protects `.env.local` from being committed

### Step 6: Firebase Setup (Optional)

The app works **perfectly fine in demo mode** without Firebase. Firebase is only needed for:
- User authentication (login/signup)
- Cloud storage for user data
- Real-time database features

**For demo/testing purposes**: Leave the demo values as-is. The app will work with temporary sessions.

**For production use**: Create a Firebase project at https://firebase.google.com/ and add real credentials.

### Step 7: Verify Database Files

The project includes pre-configured SQLite databases:
- `crop-navi.db` - Main application data
- `pos.db` - Point of sale system data

These should be in the project root folder. If they're missing, the app will create them automatically on first run.

### Step 8: Run the Development Server

Start the development server:

```bash
npm run dev
```

You should see output like:
```
▲ Next.js 15.1.0
- Local:        http://localhost:3000
- Ready in 2.5s
```

### Step 9: Open in Browser

1. Open your web browser
2. Navigate to: **http://localhost:3000**
3. You should see the Crop Navi homepage!

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] Homepage loads without errors
- [ ] Navigation menu works
- [ ] Dashboard displays data
- [ ] Crop recommendation page loads
- [ ] Weather widget shows data
- [ ] AI chatbot responds (requires valid API key)
- [ ] No console errors in browser (F12 → Console tab)

## 🐛 Troubleshooting

### Port Already in Use

**Error**: `Port 3000 is already in use`

**Solution**:
```bash
# Kill process on port 3000 (Windows)
npx kill-port 3000

# Or use a different port
npm run dev -- -p 3001
```

### Module Not Found Errors

**Error**: `Cannot find module 'xyz'`

**Solution**:
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### API Key Issues

**Error**: `API key not valid` or AI features not working

**Solution**:
1. Check `.env.local` file exists in project root
2. Verify API key is correct (no extra spaces)
3. Ensure file is named exactly `.env.local` (not `.env.local.txt`)
4. Restart the development server after changing `.env.local`

### Build Cache Issues

**Error**: Unexpected behavior or stale data

**Solution**:
```bash
# Clear Next.js cache
rm -rf .next

# Restart dev server
npm run dev
```

### Node Version Issues

**Error**: `engine "node" is incompatible`

**Solution**:
- Update Node.js to version 18.x or higher
- Download from: https://nodejs.org/

### TypeScript Errors

**Error**: TypeScript compilation errors

**Solution**:
```bash
# Check for type errors
npm run typecheck

# Most errors won't prevent the app from running
# The app should still work in dev mode
```

### Map Not Displaying

**Issue**: Leaflet maps not showing

**Solution**:
1. Check browser console for errors
2. Ensure you have internet connection (for map tiles)
3. Try refreshing the page

### Database Locked Error

**Error**: `database is locked`

**Solution**:
1. Close any other instances of the app
2. Delete `.db-journal` files if present
3. Restart the dev server

## 🔧 Additional Configuration

### Change Default Port

Edit `package.json`:
```json
"scripts": {
  "dev": "next dev --turbopack -p 3001"
}
```

### Enable TypeScript Strict Mode

Edit `tsconfig.json` and set:
```json
"strict": true
```

### Production Build

To create an optimized production build:

```bash
# Build the app
npm run build

# Start production server
npm start
```

## 📖 Learning Resources

- **Next.js Documentation**: https://nextjs.org/docs
- **React Documentation**: https://react.dev/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Firebase Docs**: https://firebase.google.com/docs

## 🎓 Understanding the Project Structure

```
src/
├── app/                  # Pages (each folder = route)
│   ├── page.tsx         # Homepage (/)
│   ├── dashboard/       # Dashboard page (/dashboard)
│   └── ...             # Other feature pages
├── components/          # Reusable UI components
├── ai/                 # AI flows and chatbot logic
└── lib/                # Utility functions
```

## 🔄 Common Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type checking
npm run typecheck
```

## 💡 Tips for Success

1. **Always run `npm install`** after pulling updates or moving the project
2. **Restart dev server** after changing `.env.local` or config files
3. **Check browser console** (F12) for errors if something doesn't work
4. **Keep Node.js updated** to the latest LTS(Long Term Support) version
5. **Don't delete** `.next`, `node_modules`, or `.db` files while server is running

## 🆘 Getting Help

If you encounter issues:

1. Check the error message carefully
2. Look in this troubleshooting section
3. Search the error online (Stack Overflow, GitHub)
4. Check in-app Support page for FAQs
5. Contact the person who shared this project

## 🎯 Next Steps

Once setup is complete:

1. **Explore the Features**: Navigate through all pages to see what the app can do
2. **Test AI Features**: Try the crop recommendation and chatbot
3. **Check Weather**: View real-time weather data
4. **Customize**: Modify colors, text, or features as needed
5. **Learn**: Review the code to understand how it works

---

**Happy Farming! 🌾**

If you have any questions about setup, don't hesitate to reach out to the project maintainer.
