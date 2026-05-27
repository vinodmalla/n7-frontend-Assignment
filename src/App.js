import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar';
import HeroSection from './Components/HeroSection';
import SolutionSection from './Components/SolutionSection';
import CoreBankingSolution from './Components/CoreBankingSolution';
import DigitalBankingSection from './Components/DigitalBankingSection';
import InsightsSection from './Components/InsightsSection';
import FooterSection from './Components/FooterSection';
function App() {
  return (
    <div className="App">
      <Navbar />
      <HeroSection />
      <SolutionSection />
      <CoreBankingSolution />
      <DigitalBankingSection />
      <InsightsSection />
      <FooterSection />

    </div>
  );
}

export default App;
