# Component Code Reference

All component code was generated in our conversation. Copy each component from the conversation into the corresponding file listed below.

## 📂 File Structure & Code Locations

### Core Files (from conversation messages)

**src/App.jsx**
- Location: Final message of session (Dashboard creation)
- Full React Router setup with all routes
- ~50 lines of code

**src/components/Dashboard.jsx**  
- Location: Final message (Visualization #12)
- Complete master dashboard with navigation
- ~500+ lines of code
- Features: Real-time counters, fact ticker, viz grid, player cards

### Visualization Components

**1. src/components/visualizations/DeathWealthCorrelation.jsx**
- Location: Message about Visualization #1
- Dual-axis Recharts line chart
- ~400+ lines
- Features: Timeline playback, event annotations, statistics grid

**2. src/components/visualizations/SankeyBloodMoney.jsx**
- Location: Message about Visualization #2  
- D3 Sankey diagram with animated particles
- ~600+ lines
- Features: 8-layer flow, Teva double-dip highlight, flow statistics

**3. src/components/visualizations/NetworkGraph.jsx**
- Location: Message about Visualization #3
- D3 force-directed network graph
- ~500+ lines
- Features: 30+ nodes, 40+ connections, filter modes, draggable

**4. src/components/visualizations/WealthComparison.jsx**
- Location: Message about Visualization #4
- Recharts horizontal bar comparison
- ~550+ lines
- Features: 4 comparison modes, stacking animation, property breakdowns

**5. src/components/visualizations/Timeline.jsx**
- Location: Message about Visualization #5
- D3 three-track timeline
- ~650+ lines
- Features: Deaths/Corporate/Wealth tracks, playback, event details

**6. src/components/visualizations/RealEstateMap.jsx**
- Location: Message about Visualization #6
- D3 geoAlbersUsa map projection
- ~600+ lines
- Features: Death density heat, property markers, zoom controls

**7. src/components/visualizations/PoliticalCorruptionWeb.jsx**
- Location: Message about Visualization #7
- D3 chord diagram
- ~700+ lines
- Features: Donations → legislation flows, 5 corruption cases, ROI calcs

**8. src/components/visualizations/FamilyDynastyTree.jsx**
- Location: Message about Visualization #8
- D3 tree visualization
- ~500+ lines
- Features: 3 generations, foundations, 2044 projections, perpetual machine

**9. src/components/visualizations/ComparisonCalculator.jsx**
- Location: Message about Visualization #9
- Interactive calculation tool
- ~550+ lines
- Features: Custom input, 8 presets, real examples, wealth slider

**10. src/components/visualizations/OffshoreGlobe.jsx**
- Location: Message about Visualization #10
- D3 world map with money flows
- ~700+ lines
- Features: 10 tax havens, animated flows, Ugland House feature

**11. src/components/visualizations/VictimMemorial.jsx**
- Location: Message about Visualization #11
- Scrolling memorial wall
- ~600+ lines
- Features: 1200 names, personal stories, live death counter

## 📋 Data File

**src/data/tracker-data.json**
- Create this file with the complete dataset structure
- Include: deaths, settlements, billionaires, money flows, timeline events
- Referenced throughout the conversation in visualization descriptions

## ⚙️ Configuration Files

All config files are already created in this package:
- ✅ package.json
- ✅ vite.config.js
- ✅ tailwind.config.js
- ✅ postcss.config.js
- ✅ index.html
- ✅ src/main.jsx
- ✅ src/styles/globals.css

## 🚀 Implementation Steps

1. **Copy each component** from the conversation into its corresponding file
2. **Create tracker-data.json** with the dataset (structure provided in conversation)
3. **Run:** `npm install`
4. **Run:** `npm run dev`
5. **Navigate** to http://localhost:5173

## 💡 Tips

- Each component is self-contained
- All use the same color system from tailwind.config.js
- All use Framer Motion for animations
- D3 visualizations use similar patterns
- Check the conversation for exact code - it's all there!

## 📊 Component Dependencies

All components use:
- React hooks (useState, useEffect, useRef)
- Framer Motion (motion, AnimatePresence)
- D3.js (various modules)
- Recharts (for chart components)
- React Router (Link component for Dashboard)

Already configured in package.json!
