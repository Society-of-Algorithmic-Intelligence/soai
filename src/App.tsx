import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/layout/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Membership from './pages/Membership';
import Contact from './pages/Contact';
import Jobs from './pages/Jobs';
import JobDetail from './pages/JobDetail';
import Privacy from './pages/Privacy';
import Events from './pages/Events';
import News from './pages/News';
import TeamSection from './pages/teams/TeamSection';
import LeadershipNetwork from './pages/teams/LeadershipNetwork';
import MembershipCheckout from './pages/MembershipCheckout';
import Maintenance from './pages/Maintenance';
import ComingSoon from './pages/ComingSoon';
import MembershipRegister from './pages/MembershipRegister';
import MembershipSuccess from './pages/MembershipSuccess';
import IntelligenceX2026 from './pages/IntelligenceX2026';
import IntelligenceX2027 from './pages/IntelligenceX2027';
import IntelligenceX2027Registration from './pages/IntelligenceX2027Registration';
import QuantumAIAndRiskManagement from './pages/events/Quantum_AI_and_risk_management';
import MatsuokaSeminar2026 from './pages/events/MatsuokaSeminar2026';
// import SoAI2027ExecutiveProgramme from './pages/events/SoAI2027ExecutiveProgramme';
import IntelligenceX2026Tutorials from './pages/events/IntelligenceX2026Tutorials';
import IntelligenceX2026Showcase from './pages/events/IntelligenceX2026Showcase';
import IntelligenceX2026Accommodation from './pages/events/IntelligenceX2026Accommodation';
import SwitzerlandSingaporePremeeting from './pages/events/SwitzerlandSingaporePremeeting';
import IntelligenceX2026TravelSupport from './pages/events/IntelligenceX2026TravelSupport';
import IntelligenceX2026ExecutiveTrack from './pages/events/IntelligenceX2026ExecutiveTrack';
import IntelligenceX2026PanelDiscussions from './pages/events/IntelligenceX2026PanelDiscussions';
import IntelligenceX2026KeynoteSpeakers from './pages/events/IntelligenceX2026KeynoteSpeakers';
import IntelligenceX2026CallForPapers from './pages/events/IntelligenceX2026CallForPapers';
import TrainingProgrammes from './pages/training/TrainingProgrammes';
import QuantumTechnologyBusinessLeaders from './pages/training/QuantumTechnologyBusinessLeaders';
import AgenticCoding from './pages/training/AgenticCoding';
import PaymentSuccess from './pages/PaymentSuccess';

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="about/teams/:sectionId" element={<TeamSection />} />
          <Route path="about/leadership-network" element={<LeadershipNetwork />} />
          <Route path="membership" element={<Membership />} />
          <Route path="membership/checkout" element={<MembershipCheckout />} />
          <Route path="membership/register" element={<MembershipRegister />} />
          <Route path="membership/success" element={<MembershipSuccess />} />
          <Route path="contact" element={<Contact />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="jobs/:jobId" element={<JobDetail />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="training" element={<TrainingProgrammes />} />
          <Route path="training/quantum-technology-for-business-leaders" element={<QuantumTechnologyBusinessLeaders />} />
          <Route path="training/agentic-coding" element={<AgenticCoding />} />
          <Route path="events" element={<Events />} />
          <Route path="events/intelligencex-2026" element={<IntelligenceX2026 />} />
          <Route path="events/intelligencex-2027" element={<IntelligenceX2027 />} />
          <Route path="events/intelligencex-2027/register" element={<IntelligenceX2027Registration />} />
          <Route path="events/intelligencex-2026/register" element={<Navigate to="/events/intelligencex-2026" replace />} />
          <Route path="events/intelligencex-2026/tutorials" element={<IntelligenceX2026Tutorials />} />
          <Route path="events/intelligencex-2026/showcase" element={<IntelligenceX2026Showcase />} />
          <Route path="events/intelligencex-2026/accommodation" element={<IntelligenceX2026Accommodation />} />
          <Route path="events/intelligencex-2026/accommodation/book" element={<Navigate to="/events/intelligencex-2026/accommodation" replace />} />
          <Route path="events/intelligencex-2026/hackathon-register" element={<Navigate to="/events/intelligencex-2026" replace />} />
          <Route path="events/intelligencex-2026/switzerland-singapore-premeeting" element={<SwitzerlandSingaporePremeeting />} />
          <Route path="events/intelligencex-2026/travel-support" element={<IntelligenceX2026TravelSupport />} />
          <Route path="events/intelligencex-2026/executive-track" element={<IntelligenceX2026ExecutiveTrack />} />
          <Route path="events/intelligencex-2026/panel-discussions" element={<IntelligenceX2026PanelDiscussions />} />
          <Route path="events/intelligencex-2026/keynote-speakers" element={<IntelligenceX2026KeynoteSpeakers />} />
          <Route path="events/intelligencex-2026/call-for-papers" element={<IntelligenceX2026CallForPapers />} />
          <Route path="events/quantum-ai-risk-management" element={<QuantumAIAndRiskManagement />} />
          <Route path="events/20261127-282974" element={<MatsuokaSeminar2026 />} />
          {/* <Route path="events/soai-2027-executive-programme" element={<SoAI2027ExecutiveProgramme />} /> */}
          <Route path="payment-success" element={<PaymentSuccess />} />
          <Route path="news" element={<News />} />
          <Route path="maintenance" element={<Maintenance />} />
          <Route path="coming-soon" element={<ComingSoon />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;