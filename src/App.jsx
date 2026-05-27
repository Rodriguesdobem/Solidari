import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { AuthProvider } from './AuthContext'
import PageTransition from './PageTransition.jsx'
import ScreenFrame from './pages/ScreenFrame.jsx'
import Home from './pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Ranking from './pages/Ranking.jsx'
import Campaigns from './pages/Campaigns.jsx'
import Profile from './pages/Profile.jsx'
import Login from './pages/Login.jsx'
import CampaignDetail from './pages/CampaignDetail.jsx'

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/dashboard" element={<PageTransition><ScreenFrame><Dashboard /></ScreenFrame></PageTransition>} />
        <Route path="/ranking" element={<PageTransition><ScreenFrame><Ranking /></ScreenFrame></PageTransition>} />
        <Route path="/campaigns" element={<PageTransition><ScreenFrame><Campaigns /></ScreenFrame></PageTransition>} />
        <Route path="/campaigns/:id" element={<PageTransition><ScreenFrame><CampaignDetail /></ScreenFrame></PageTransition>} />
        <Route path="/profile" element={<PageTransition><ScreenFrame><Profile /></ScreenFrame></PageTransition>} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AnimatedRoutes />
    </AuthProvider>
  )
}
