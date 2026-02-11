import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Disclaimer from './components/Disclaimer';
import RealTimeTicker from './components/visualizations/RealTimeTicker';
import Dashboard from './components/Dashboard';
import DeathWealthCorrelation from './components/visualizations/DeathWealthCorrelation';
import SankeyBloodMoney from './components/visualizations/SankeyBloodMoney';
import NetworkGraph from './components/visualizations/NetworkGraph';
import WealthComparison from './components/visualizations/WealthComparison';
import Timeline from './components/visualizations/Timeline';
import RealEstateMap from './components/visualizations/RealEstateMap';
import PoliticalCorruptionWeb from './components/visualizations/PoliticalCorruptionWeb';
import FamilyDynastyTree from './components/visualizations/FamilyDynastyTree';
import ComparisonCalculator from './components/visualizations/ComparisonCalculator';
import OffshoreGlobe from './components/visualizations/OffshoreGlobe';
import VictimMemorial from './components/visualizations/VictimMemorial';
import './styles/globals.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-rx-cream text-label-black">
        <Disclaimer />
        <RealTimeTicker />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/death-wealth" element={<DeathWealthCorrelation />} />
          <Route path="/sankey" element={<SankeyBloodMoney />} />
          <Route path="/money-flow" element={<SankeyBloodMoney />} />
          <Route path="/network" element={<NetworkGraph />} />
          <Route path="/wealth-comparison" element={<WealthComparison />} />
          <Route path="/comparison" element={<WealthComparison />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/real-estate-map" element={<RealEstateMap />} />
          <Route path="/map" element={<RealEstateMap />} />
          <Route path="/political-corruption" element={<PoliticalCorruptionWeb />} />
          <Route path="/dynasty" element={<FamilyDynastyTree />} />
          <Route path="/calculator" element={<ComparisonCalculator />} />
          <Route path="/offshore" element={<OffshoreGlobe />} />
          <Route path="/memorial" element={<VictimMemorial />} />
        </Routes>
        <Disclaimer />
      </div>
    </Router>
  );
}

export default App;
