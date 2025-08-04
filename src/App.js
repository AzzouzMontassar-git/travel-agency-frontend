import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Packages from './pages/Packages'
import Destination from './pages/Destination'
import Booking from './pages/Booking'
import Payment from './pages/Payment'
import BookingConfirmation from './pages/BookingConfirmation'
import Team from './pages/Team'
import Testimonial from './pages/Testimonial'
import Error from './pages/Error'
import Contact from './pages/Contact'
import Avis from './pages/Avis'
import Hebergement from './pages/Hebergement'
import MesReservations from './pages/MesReservations'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import ForgotPassword from './pages/ForgotPassword'
// Admin imports
import AdminLayout from './admin/components/AdminLayout'
import AdminDashboard from './admin/pages/AdminDashboard'
import AdminVoyages from './admin/pages/AdminVoyages'
import AdminReservations from './admin/pages/AdminReservations'
import AdminClients from './admin/pages/AdminClients'
import AdminHebergements from './admin/pages/AdminHebergements'
import AdminAvis from './admin/pages/AdminAvis'
import AdminStatistiques from './admin/pages/AdminStatistiques'
import AdminParametres from './admin/pages/AdminParametres'
import AdminProfile from './admin/pages/AdminProfile'
import React from 'react';

export default function App() {
  return (
    <div>
        <Routes>
        {/* Routes d'authentification - Sans Header/Footer */}
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/forgot-password' element={<ForgotPassword/>}/>
        
        {/* Routes Admin - Sans Header/Footer */}
        <Route path='/admin' element={<AdminLayout/>}>
          <Route index element={<AdminDashboard/>}/>
          <Route path='dashboard' element={<AdminDashboard/>}/>
          <Route path='voyages' element={<AdminVoyages/>}/>
          <Route path='hebergements' element={<AdminHebergements/>}/>
          <Route path='reservations' element={<AdminReservations/>}/>
          <Route path='clients' element={<AdminClients/>}/>
          <Route path='avis' element={<AdminAvis/>}/>
          <Route path='statistiques' element={<AdminStatistiques/>}/>
          <Route path='profile' element={<AdminProfile/>}/>
          <Route path='parametres' element={<AdminParametres/>}/>
        </Route>
        
        {/* Routes Front Office - Avec Header/Footer */}
        <Route path='/*' element={
          <>
            <Header />
            <Routes>
              <Route path='/' element={<Home/>}/>
              <Route path='/about' element={<About/>}/>
              <Route path='/services' element={<Services/>}/>
              <Route path='/packages' element={<Packages/>}/>
              <Route path='/destination' element={<Destination/>}/>
              <Route path='/booking' element={<Booking/>}/>
              <Route path='/payment' element={<Payment/>}/>
              <Route path='/booking-confirmation' element={<BookingConfirmation/>}/>
              <Route path='/team' element={<Team/>}/>
              <Route path='/testimonial' element={<Testimonial/>}/>
              <Route path='/avis' element={<Avis/>}/>
              <Route path='/hebergement' element={<Hebergement/>}/>
              <Route path='/mes-reservations' element={<MesReservations/>}/>
              <Route path='/profile' element={<Profile/>}/>
              <Route path='/error' element={<Error/>}/>
              <Route path='/contact' element={<Contact/>}/>
            </Routes>
            <Footer />
          </>
        } />
        </Routes>
    </div>
  )
}
