import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import TouristHome from './pages/TouristHome'
import ItineraryPlanner from './pages/ItineraryPlanner'
import SustainabilityDashboard from './pages/SustainabilityDashboard'
import VendorDashboard from './pages/VendorDashboard'

function App() {
    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/" element={<TouristHome />} />
                    <Route path="/plan" element={<ItineraryPlanner />} />
                    <Route path="/impact" element={<SustainabilityDashboard />} />
                    <Route path="/vendor" element={<VendorDashboard />} />
                </Routes>
            </div>
        </Router>
    )
}

export default App
