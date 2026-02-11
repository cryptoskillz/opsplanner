import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import DashboardHome from './scenarios/DashboardHome';
import InboundLogistics from './scenarios/InboundLogistics';
import PerfectSale from './scenarios/PerfectSale';
import SkuLifecycle from './scenarios/SkuLifecycle';
import FailureRecovery from './scenarios/FailureRecovery';
import ReturnsCredits from './scenarios/ReturnsCredits';
import StatusPage from './components/StatusPage';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-black text-white selection:bg-blue-500/30">
        <Sidebar />
        <main className="main-content flex-1 ml-72 p-10 overflow-y-auto">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/scenario-a" element={<InboundLogistics />} />
            <Route path="/scenario-b" element={<PerfectSale />} />
            <Route path="/scenario-c" element={<SkuLifecycle />} />
            <Route path="/scenario-d" element={<FailureRecovery />} />
            <Route path="/scenario-e" element={<ReturnsCredits />} />
            <Route path="/status" element={<StatusPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
