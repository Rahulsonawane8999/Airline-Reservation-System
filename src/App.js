import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/Homepage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import FlightSearchPage from './pages/FlightSearchPage'
import FlightDetailsPage from './pages/FlightDetailsPage'
import BookingHistoryPage from './pages/BookingHistoryPage'
import AdminFlightsPage from './pages/AdminFlightsPage'
import { useAuth } from './hooks/useAuth'

export default function App() {
  const { isAuthenticated, userHasRole } = useAuth()

  return (
    <div>
      
      <Header />
      <main style={{ padding: 20 }}>
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/flights" element={<FlightSearchPage />} />
          <Route path="/flights/:id" element={<FlightDetailsPage />} />
          <Route
            path="/bookings"
            element={isAuthenticated ? <BookingHistoryPage /> : <Navigate to="/login" replace />}
          />
          <Route
            path="/admin/flights"
            element={isAuthenticated && userHasRole('ROLE_ADMIN') ? <AdminFlightsPage /> : <Navigate to="/" replace />}
          />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </main>
    </div>
  )
}