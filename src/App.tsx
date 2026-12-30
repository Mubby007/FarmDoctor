import { Routes, Route, Navigate } from 'react-router'
import Login from './auth/Login'
import SignUp from './auth/SignUp'
import ForgotPassword from './auth/ForgetPassword'
import './App.css'
import ResetPassword from './auth/ResetPassword'
import Home from './dashboard/Home'
import Scan from './dashboard/Scan'
import ProtectedRoute from './auth/ProtectedRoute'
import Community from './dashboard/Community'
import Profile from './dashboard/Profile'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp/>} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route element={<ProtectedRoute />}> 
      <Route path="/home" element={<Home />} />
      <Route path="/scan" element={<Scan />} />
      <Route path="/community" element={<Community />} />
      <Route path="/profile" element={<Profile />} />
      
      </Route>
      
    </Routes>
  )
}