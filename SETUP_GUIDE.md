# 🚀 Setup Guide - Opioid Profiteering Tracker

## What You Have

This package contains:
- ✅ Complete project structure
- ✅ All configuration files (package.json, vite, tailwind, etc.)
- ✅ Placeholder files for all components
- ✅ Sample data structure
- ✅ Complete documentation

## What You Need To Do

**Copy the component code from our conversation into the placeholder files.**

## Step-by-Step Setup

### 1. Extract the ZIP
```bash
unzip opioid-tracker-complete.zip
cd opioid-tracker-complete
```

### 2. Install Dependencies
```bash
npm install
```

This installs:
- React 18
- Vite
- D3.js
- Recharts
- Framer Motion
- React Router
- Tailwind CSS
- All other dependencies

### 3. Copy Component Code

Open `COMPONENT_CODE_REFERENCE.md` - it tells you exactly where to find each component's code in our conversation.

For each component:
1. Find the conversation message (e.g., "Visualization #1")
2. Copy the complete code
3. Paste into the corresponding file

#### Priority Order:

**Start with these (required for basic functionality):**
1. `src/App.jsx` - Router setup (from final message)
2. `src/components/Dashboard.jsx` - Master dashboard (from final message)

**Then add visualizations (in any order):**
3. `src/components/visualizations/DeathWealthCorrelation.jsx`
4. `src/components/visualizations/SankeyBloodMoney.jsx`
5. `src/components/visualizations/NetworkGraph.jsx`
... and so on for all 11 visualizations

### 4. Test Each Component

After copying a component:
```bash
npm run dev
```

Navigate to http://localhost:5173 and test the route.

### 5. Build for Production

When all components are copied:
```bash
npm run build
```

Output will be in `dist/` folder.

## File Locations

```
All component code is in our conversation messages:
├── App.jsx ...................... Final message (Dashboard)
├── Dashboard.jsx ................ Final message (Visualization #12)
├── DeathWealthCorrelation.jsx ... Message about Visualization #1
├── SankeyBloodMoney.jsx ......... Message about Visualization #2
├── NetworkGraph.jsx ............. Message about Visualization #3
├── WealthComparison.jsx ......... Message about Visualization #4
├── Timeline.jsx ................. Message about Visualization #5
├── RealEstateMap.jsx ............ Message about Visualization #6
├── PoliticalCorruptionWeb.jsx ... Message about Visualization #7
├── FamilyDynastyTree.jsx ........ Message about Visualization #8
├── ComparisonCalculator.jsx ..... Message about Visualization #9
├── OffshoreGlobe.jsx ............ Message about Visualization #10
└── VictimMemorial.jsx ........... Message about Visualization #11
```

## Troubleshooting

### Missing imports?
All dependencies are in `package.json`. Just run `npm install`.

### Component not rendering?
1. Check you copied the complete code
2. Check imports at the top of the file
3. Check the browser console for errors

### Styling issues?
All colors are defined in `tailwind.config.js` and should work automatically.

### Routes not working?
Make sure `src/App.jsx` has all routes defined and components imported.

## Quick Test

After setup, you should see:
1. Dashboard at `/` with real-time counters
2. All 11 visualizations accessible via navigation
3. Responsive design on mobile/tablet/desktop
4. Smooth animations via Framer Motion

## Production Deployment

### Build
```bash
npm run build
```

### Deploy to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag `dist/` folder to Netlify
- **GitHub Pages**: Use `gh-pages` branch
- **Your server**: Upload `dist/` contents

## Need Help?

Check:
1. `README.md` - Project overview
2. `COMPONENT_CODE_REFERENCE.md` - Exact code locations
3. This file - Setup instructions

All code is in our conversation - search for "Visualization #X" to find each component!

## Total Code to Copy

- ~7,000 lines total
- ~500 lines Dashboard
- ~400-700 lines per visualization
- All available in conversation

**Time estimate: 30-60 minutes to copy all components**

Then you'll have a fully functional investigation tracker! 🎉
