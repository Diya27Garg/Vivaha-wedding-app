// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect, lazy, Suspense } from "react";

// Import all pages
const SplashScreen = lazy(() => import("./pages/SplashScreen"));
const IntroScreens = lazy(() => import("./pages/IntroScreens"));
const RealWeddings = lazy(() => import("./pages/RealWeddings"));
const RoleSelection = lazy(() => import("./pages/RoleSelection"));
const Login = lazy(() => import("./pages/Login"));
const CoupleForm = lazy(() => import("./pages/CoupleForm"));
const VendorOnboarding = lazy(() => import("./pages/VendorForm"));
const CoupleDashboard = lazy(() => import("./pages/CoupleDashboard"));
const Checklist = lazy(() => import("./pages/Checklist"));
const InspirationBoard = lazy(() => import("./pages/InspirationBoard"));
const BuildPackage = lazy(() => import("./pages/BuildPackage"));
const CoupleProfile = lazy(() => import("./pages/CoupleProfile"));
const VendorDashboard = lazy(() => import("./pages/VendorDashboard"));
const Messaging = lazy(() => import("./pages/Messaging"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const PremiumPage = lazy(() => import("./pages/PremiumPage"));
const InvitationDesign = lazy(() => import("./pages/InvitationDesign"));
const BudgetPlanner = lazy(() => import("./pages/BudgetPlanner"));
const WellnessHub = lazy(() => import("./pages/WellnessHub"));
const SustainabilityHub = lazy(() => import("./pages/SustainabilityHub"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const RasamRiwaz = lazy(() => import("./pages/RasamRiwaz"));
const LegalDocs = lazy(() => import("./pages/LegalDocs"));
const AIAssistantPage = lazy(() => import("./pages/AIAssistantPage"));
const ScheduleMeeting = lazy(() => import("./pages/ScheduleMeeting"));

function App() {
  const [user, setUser] = useState({ 
    name: "Guest", 
    role: "couple", 
    premium: false 
  });
  const [admin, setAdmin] = useState(null);
  const [showScroll, setShowScroll] = useState(false);

  // Back to Top Button Logic
  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 300);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Cleanup
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <BrowserRouter>
      <Suspense fallback={<div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: "#AC1634", fontFamily: "'DM Sans', sans-serif" }}>Loading…</div>}>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/real-weddings" element={<RealWeddings />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/role" element={<RoleSelection user={user} setUser={setUser} />} />
        <Route path="/couple-form" element={<CoupleForm setUser={setUser} />} />
        <Route path="/onboarding/vendor" element={<VendorOnboarding setUser={setUser} />} />
        <Route path="/home" element={<CoupleDashboard user={user} setUser={setUser} />} />
        <Route path="/vendor/dashboard" element={<VendorDashboard user={user} setUser={setUser} />} />
        <Route path="/checklist" element={<Checklist user={user} setUser={setUser} />} />
        <Route path="/inspiration" element={<InspirationBoard user={user} setUser={setUser} />} />
        <Route path="/package" element={<BuildPackage user={user} setUser={setUser} />} />
        <Route path="/profile" element={<CoupleProfile setUser={setUser} user={user} />} />
        <Route path="/messages" element={<Messaging user={user} setUser={setUser} />} />
        <Route path="/admin-login" element={<AdminLogin setAdmin={setAdmin} />} />
        <Route path="/admin" element={<AdminDashboard admin={admin} setAdmin={setAdmin} />} />
        <Route path="/premium" element={<PremiumPage user={user} setUser={setUser} />} />
        <Route path="/invitation-design" element={<InvitationDesign user={user} setUser={setUser} />} />
        <Route path="/budget-planner" element={<BudgetPlanner />} />
        <Route path="/wellness" element={<WellnessHub user={user} setUser={setUser} />} />
        <Route path="/sustainability" element={<SustainabilityHub />} />
        <Route path="/rasam-riwaz" element={<RasamRiwaz />} />
        <Route path="/legal-docs" element={<LegalDocs />} />
        <Route path="/ai-assistant" element={<AIAssistantPage user={user} />} />
        <Route path="/schedule-meeting/:bookingId" element={<ScheduleMeeting />} />
      </Routes>
      </Suspense>
      
      {/* Back to Top Button */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          style={{
            position: "fixed",
            bottom: "80px",
            right: "20px",
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            background: "#AC1634",
            color: "white",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
            fontWeight: "bold",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease",
            zIndex: 1000,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.1)";
            e.currentTarget.style.background = "#E77291";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.background = "#AC1634";
          }}
        >
          ↑
        </button>
      )}
    </BrowserRouter>
  );
}

export default App;