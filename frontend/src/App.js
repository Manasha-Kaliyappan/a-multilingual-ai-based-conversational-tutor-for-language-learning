import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProfileDetails from './pages/ProfileDetails';
import EditProfile from './pages/EditProfile';
import PracticeSession from './pages/PracticeSession';
import LanguageSelect from './pages/LanguageSelect'; 
import Feedback from './pages/Feedback'; //import LandingPage from './pages/LandingPage'; // 👈 new landing page
import Conversation from "./pages/Conversation";


function App() {
  return (
    <Router>
      <Routes>
         <Route path="/" element={<Login />} /> {/*landing page first */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<ProfileDetails />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/practice-session" element={<PracticeSession />} />
        <Route path="/language-select" element={<LanguageSelect />} />
        <Route path="/feedback" element={<Feedback />} />
        
<Route path="/conversation" element={<Conversation />} />

      </Routes>
    </Router>
  );
}

export default App;
